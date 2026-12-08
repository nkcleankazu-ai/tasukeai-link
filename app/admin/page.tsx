
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import BankOrders from "./bank-orders";

export const runtime = "nodejs";

const menuItems = [
  { title: "依頼管理", description: "投稿された依頼を確認する", href: "/requests" },
  { title: "仕事情報", description: "仕事の募集情報を確認する", href: "/jobs" },
  { title: "職人情報", description: "職人関連のページを確認する", href: "/craftsmen" },
  { title: "清掃の仕事", description: "清掃関連の募集を確認する", href: "/cleaning-jobs" },
  { title: "外構の仕事", description: "外構関連の募集を確認する", href: "/outdoor-jobs" },
  { title: "サイトトップ", description: "サイト全体を確認する", href: "/" },
];

type AdminUser = {
  user_id: string;
  email: string | null;
  created_at: string | null;
  last_sign_in_at: string | null;
  coin_balance: number;
};

type BankOrder = {
  id: string;
  user_id: string;
  package_id: string;
  coins: number;
  amount: number;
  status: string;
  created_at: string;
  transfer_name: string | null;
};

export default async function AdminPage() {
  const supabase = createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) redirect("/login");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) redirect("/requests");

  const [
    { data: reports, error: reportError },
    { data: userData, error: userError },
  ] = await Promise.all([
    supabase
      .from("reports")
      .select("id, reporter_id, reported_user_id, request_id, category, description, created_at")
      .order("created_at", { ascending: false }),
    supabase.rpc("admin_list_users"),
  ]);

  const users = (userData ?? []) as AdminUser[];

  const userEmailById = new Map(
    users.map((item) => [item.user_id, item.email])
  );

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  let bankOrders: BankOrder[] = [];

  if (supabaseUrl && serviceRoleKey) {
    const adminClient = createSupabaseClient(
      supabaseUrl,
      serviceRoleKey
    );

    const { data: orderData, error: orderError } = await adminClient
      .from("bank_coin_orders")
      .select("id, user_id, package_id, coins, amount, status, created_at, transfer_name")
      .order("created_at", { ascending: false });

    if (!orderError && orderData) {
      bankOrders = orderData as BankOrder[];
    }
  }

  const bankOrdersWithEmail = bankOrders.map((order) => ({
    ...order,
    email: userEmailById.get(order.user_id) ?? null,
  }));

  return (
    <main style={{ padding: "24px 16px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1>管理者ダッシュボード</h1>
      <p>たすけあいリンク管理画面</p>

      <section style={{ marginTop: "28px" }}>
        <h2>管理メニュー</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "block",
                padding: "18px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                textDecoration: "none",
                color: "inherit",
                background: "#fff",
              }}
            >
              <strong style={{ display: "block", fontSize: "17px" }}>
                {item.title} →
              </strong>
              <span style={{ display: "block", marginTop: "8px", color: "#666", fontSize: "14px" }}>
                {item.description}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <BankOrders initialOrders={bankOrdersWithEmail} />

      <section style={{ marginTop: "32px" }}>
        <h2>ユーザー管理</h2>
        {userError ? (
          <p>ユーザー一覧を読み込めませんでした：{userError.message}</p>
        ) : (
          <>
            <p>登録ユーザー数：{users.length}人</p>
            {users.length === 0 ? (
              <p>登録ユーザーはいません。</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "650px" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", padding: "10px", borderBottom: "1px solid #ccc" }}>メールアドレス</th>
                      <th style={{ textAlign: "left", padding: "10px", borderBottom: "1px solid #ccc" }}>登録日時</th>
                      <th style={{ textAlign: "left", padding: "10px", borderBottom: "1px solid #ccc" }}>最終ログイン</th>
                      <th style={{ textAlign: "right", padding: "10px", borderBottom: "1px solid #ccc" }}>保有コイン</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((item: AdminUser) => (
                      <tr key={item.user_id}>
                        <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{item.email || "未登録"}</td>
                        <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                          {item.created_at ? new Date(item.created_at).toLocaleString("ja-JP") : "不明"}
                        </td>
                        <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                          {item.last_sign_in_at ? new Date(item.last_sign_in_at).toLocaleString("ja-JP") : "ログイン履歴なし"}
                        </td>
                        <td style={{ padding: "10px", borderBottom: "1px solid #eee", textAlign: "right" }}>
                          {item.coin_balance} コイン
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>

      <section id="reports" style={{ marginTop: "32px" }}>
        <h2>通報管理</h2>
        {reportError ? (
          <p>通報一覧を読み込めませんでした。</p>
        ) : !reports || reports.length === 0 ? (
          <p>現在、通報はありません。</p>
        ) : (
          reports.map((report: {
            id: number;
            created_at: string;
            category: string | null;
            description: string | null;
            request_id: string | null;
            reported_user_id: string | null;
            reporter_id: string;
          }) => (
            <article
              key={report.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "16px",
                marginBottom: "12px",
              }}
            >
              <p>通報日時：{new Date(report.created_at).toLocaleString("ja-JP")}</p>
              <p>理由：{report.category || "未入力"}</p>
              <p>詳細：{report.description || "記載なし"}</p>
              <p>対象依頼ID：{report.request_id || "未登録"}</p>
              <p>通報対象ユーザーID：{report.reported_user_id || "未登録"}</p>
              <p>通報者ID：{report.reporter_id}</p>
            </article>
          ))
        )}
      </section>

      <p style={{ marginTop: "30px", color: "#777" }}>
        管理者としてログインしています。
      </p>
    </main>
  );
}

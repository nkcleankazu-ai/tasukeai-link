
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

type RequestItem = {
  id: string;
  title: string | null;
  category: string | null;
  created_at: string | null;
};

type ApplicationItem = {
  id: string;
  request_id: string;
  created_at: string | null;
};

type CoinLot = {
  remaining: number;
  expires_at: string | null;
};

const categoryLabels: Record<string, string> = {
  money: "お金の支援",
  goods: "物資・食料",
  work: "作業の支援",
  shopping: "買い物",
  cleaning: "掃除",
  cooking: "料理",
  errands: "用事",
  other: "その他",
};

const coinPackages = [
  { id: "coins_50", name: "50コイン", price: "550円" },
  { id: "coins_100", name: "100コイン", price: "1,100円" },
  { id: "coins_300", name: "300コイン", price: "3,300円" },
  { id: "coins_550", name: "550コイン", price: "5,500円" },
];

export default function AccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [coinBalance, setCoinBalance] = useState(0);
  const [coinLots, setCoinLots] = useState<CoinLot[]>([]);
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");
  const [message, setMessage] = useState("");
  const [paymentLoading, setPaymentLoading] = useState("");

  useEffect(() => {
    async function loadAccount() {
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email || "");
      setUserId(user.id);

      const [
        requestResult,
        applicationResult,
        walletResult,
        lotResult,
      ] = await Promise.all([
        supabase
          .from("requests")
          .select("id, title, category, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),

        supabase
          .from("applications")
          .select("id, request_id, created_at")
          .eq("applicant_user_id", user.id)
          .order("created_at", { ascending: false }),

        supabase
          .from("coin_wallets")
          .select("balance")
          .eq("user_id", user.id)
          .maybeSingle(),

        supabase
          .from("coin_lots")
          .select("remaining, expires_at")
          .eq("user_id", user.id)
          .gt("remaining", 0)
          .order("expires_at", {
            ascending: true,
            nullsFirst: false,
          }),
      ]);

      if (requestResult.error) {
        setMessage("自分の依頼を読み込めませんでした。");
      } else {
        setRequests((requestResult.data || []) as RequestItem[]);
      }

      if (applicationResult.error) {
        setMessage((current) =>
          current
            ? current + " 応募履歴も読み込めませんでした。"
            : "応募履歴を読み込めませんでした。"
        );
      } else {
        setApplications(
          (applicationResult.data || []) as ApplicationItem[]
        );
      }

      if (walletResult.error) {
        setMessage((current) =>
          current
            ? current + " コイン残高を読み込めませんでした。"
            : "コイン残高を読み込めませんでした。"
        );
      } else {
        setCoinBalance(walletResult.data?.balance ?? 0);
      }

      if (lotResult.error) {
        setMessage((current) =>
          current
            ? current + " コインの有効期限を読み込めませんでした。"
            : "コインの有効期限を読み込めませんでした。"
        );
      } else {
        setCoinLots((lotResult.data || []) as CoinLot[]);
      }

      setLoading(false);
    }

    void loadAccount();
  }, [router]);

  async function startPayment(product: string) {
    setPaymentLoading(product);
    setMessage("");

    try {
      const response = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ product }),
      });

      const result = await response.json();

      if (!response.ok || !result.url) {
        throw new Error(
          result.error || "決済画面を開けませんでした。"
        );
      }

      window.location.href = result.url;
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "決済処理でエラーが発生しました。"
      );
      setPaymentLoading("");
    }
  }

  async function handleDelete(request: RequestItem) {
    const confirmed = window.confirm(
      `「${request.title || "タイトルなし"}」を削除しますか？\nこの操作は取り消せません。`
    );

    if (!confirmed) return;

    setDeletingId(request.id);
    setMessage("");

    try {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("requests")
        .delete()
        .eq("id", request.id)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();

      if (error) {
        setMessage("削除できませんでした：" + error.message);
        return;
      }

      if (!data) {
        setMessage(
          "削除できませんでした。本人の依頼か権限を確認してください。"
        );
        return;
      }

      setRequests((current) =>
        current.filter((item) => item.id !== request.id)
      );
      setMessage("依頼を削除しました。");
    } catch {
      setMessage("削除中にエラーが発生しました。");
    } finally {
      setDeletingId("");
    }
  }

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
  }

  return (
    <main
      className="container"
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "24px 16px",
      }}
    >
      <section className="section card">
        <h1>マイページ</h1>
        <p className="muted">アカウント情報と活動履歴</p>

        {loading ? (
          <p>読み込み中...</p>
        ) : (
          <>
            <div
              className="card"
              style={{
                background: "#f0f7ff",
                border: "1px solid #c9def5",
                padding: "20px",
                marginBottom: "16px",
              }}
            >
              <h2>保有コイン</h2>
              <p
                style={{
                  fontSize: "32px",
                  fontWeight: "bold",
                  margin: "8px 0",
                }}
              >
                {coinBalance.toLocaleString("ja-JP")} コイン
              </p>

              <p className="muted">
                応募1回につき5コイン、メッセージ1通につき15コインを使用します。
              </p>

              <div
                style={{
                  marginTop: "14px",
                  borderTop: "1px solid #c9def5",
                  paddingTop: "12px",
                }}
              >
                <h3>コインの有効期限</h3>

                {coinLots.length === 0 ? (
                  <p className="muted">
                    有効なコインはありません。
                  </p>
                ) : (
                  coinLots.map((lot, index) => (
                    <p
                      key={`${lot.expires_at || "bonus"}-${index}`}
                      style={{ margin: "6px 0" }}
                    >
                      {lot.expires_at
                        ? `${new Date(lot.expires_at).toLocaleDateString("ja-JP")}まで：${lot.remaining.toLocaleString("ja-JP")}コイン`
                        : `期限なし：${lot.remaining.toLocaleString("ja-JP")}コイン`}
                    </p>
                  ))
                )}

                <p className="muted">
                  購入・月額会員付与コインは付与日から180日間有効です。
                </p>
                <p className="muted">
                  新規登録特典の50コインは有効期限なしです。
                </p>
              </div>
            </div>

            <div className="card" style={{ marginBottom: "16px" }}>
              <h2>月額会員</h2>
              <p style={{ fontSize: "24px", fontWeight: "bold" }}>
                880円（税込）/ 月
              </p>
              <p>毎月150コインをプレゼント！</p>
              <p className="muted">
                毎月自動更新・いつでも解約可能
              </p>
              <button
                type="button"
                className="button"
                onClick={() => startPayment("membership")}
                disabled={!!paymentLoading}
              >
                {paymentLoading === "membership"
                  ? "決済画面を準備中..."
                  : "月額会員に登録する"}
              </button>
            </div>

            <div className="card" style={{ marginBottom: "16px" }}>
              <h2>コインを購入</h2>
              <p className="muted">
                必要な分だけコインを追加できます。
              </p>

              <p style={{ margin: "12px 0" }}>
                <Link
                  href="/account/bank-transfer"
                  className="button"
                >
                  銀行振込でコインを購入
                </Link>
              </p>

              {coinPackages.map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderTop: "1px solid #ddd",
                    padding: "14px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <p style={{ margin: "4px 0" }}>{item.price}</p>
                  </div>
                  <button
                    type="button"
                    className="button"
                    onClick={() => startPayment(item.id)}
                    disabled={!!paymentLoading}
                  >
                    {paymentLoading === item.id
                      ? "準備中..."
                      : "購入する"}
                  </button>
                </div>
              ))}
            </div>

            <div className="card">
              <h2>アカウント情報</h2>
              <p>メールアドレス：{email}</p>
            </div>

            <div className="card">
              <h2>自分が投稿した依頼（{requests.length}件）</h2>

              {requests.length === 0 ? (
                <p>まだ依頼を投稿していません。</p>
              ) : (
                requests.map((request) => (
                  <article key={request.id}>
                    <hr />
                    <p className="tag">
                      {categoryLabels[request.category || "other"] || "その他"}
                    </p>
                    <h3>
                      <Link href={`/requests/${request.id}`}>
                        {request.title || "タイトルなし"}
                      </Link>
                    </h3>
                    <p>
                      <Link href={`/requests/${request.id}/applications`}>
                        応募者を確認する
                      </Link>
                    </p>
                    <button
                      type="button"
                      className="button secondary"
                      onClick={() => handleDelete(request)}
                      disabled={deletingId === request.id}
                      style={{
                        background: "#b42318",
                        color: "#fff",
                        marginTop: "8px",
                      }}
                    >
                      {deletingId === request.id
                        ? "削除中..."
                        : "この依頼を削除"}
                    </button>
                  </article>
                ))
              )}
            </div>

            <div className="card">
              <h2>応募した依頼（{applications.length}件）</h2>

              {applications.length === 0 ? (
                <p>まだ応募していません。</p>
              ) : (
                applications.map((application) => (
                  <article key={application.id}>
                    <hr />
                    <p>
                      <Link href={`/requests/${application.request_id}`}>
                        応募した依頼の詳細を見る
                      </Link>
                    </p>
                    {application.created_at && (
                      <p className="muted">
                        応募日：
                        {new Date(
                          application.created_at
                        ).toLocaleDateString("ja-JP")}
                      </p>
                    )}
                  </article>
                ))
              )}
            </div>
          </>
        )}

        {message && <p role="status">{message}</p>}

        <p>
          <Link href="/requests">依頼一覧へ戻る</Link>
        </p>

        <button className="button secondary" onClick={handleLogout}>
          ログアウト
        </button>
      </section>
    </main>
  );
}

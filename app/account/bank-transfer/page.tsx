
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

const packages = [
  { id: "coins_50", name: "50コイン", coins: 50, amount: 550 },
  { id: "coins_100", name: "100コイン", coins: 100, amount: 1100 },
  { id: "coins_300", name: "300コイン", coins: 300, amount: 3300 },
  { id: "coins_550", name: "550コイン", coins: 550, amount: 5500 },
];

type BankOrder = {
  id: string;
  coins: number;
  amount: number;
  status: string;
  created_at: string;
  transfer_name: string | null;
};

export default function BankTransferPage() {
  const supabase = createClient();
  const router = useRouter();

  const [selected, setSelected] = useState("coins_50");
  const [transferName, setTransferName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [orders, setOrders] = useState<BankOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const selectedPackage = packages.find((p) => p.id === selected)!;

  async function loadOrders() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("bank_coin_orders")
      .select("id, coins, amount, status, created_at, transfer_name")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setOrders((data || []) as BankOrder[]);
    }

    setOrdersLoading(false);
  }

  useEffect(() => {
    void loadOrders();
  }, []);

  async function submitOrder() {
    const name = transferName.trim();

    if (!name) {
      setMessage("振込名義を入力してください。");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.push("/login");
        return;
      }

      const { error } = await supabase.from("bank_coin_orders").insert({
        user_id: user.id,
        package_id: selectedPackage.id,
        coins: selectedPackage.coins,
        amount: selectedPackage.amount,
        transfer_name: name,
      });

      if (error) throw error;

      setMessage(
        "振込申請を受け付けました。入力した名義でお振込みください。入金確認後、コインを付与します。"
      );
      setTransferName("");
      await loadOrders();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "申請に失敗しました。時間をおいて再度お試しください。"
      );
    } finally {
      setLoading(false);
    }
  }

  function statusLabel(status: string) {
    if (status === "pending") return "入金確認待ち";
    if (status === "approved") return "入金確認済み・コイン付与済み";
    if (status === "rejected") return "却下";
    return status;
  }

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
      <h1>銀行振込でコイン購入</h1>
      <p>購入するコイン数を選択してください。</p>

      {packages.map((item) => (
        <label
          key={item.id}
          style={{
            display: "block",
            padding: 14,
            marginBottom: 10,
            border: selected === item.id ? "2px solid #2563eb" : "1px solid #ccc",
            borderRadius: 8,
          }}
        >
          <input
            type="radio"
            name="package"
            value={item.id}
            checked={selected === item.id}
            onChange={() => setSelected(item.id)}
          />
          {" "}
          {item.name} ／ {item.amount.toLocaleString("ja-JP")}円
        </label>
      ))}

      <h2 style={{ marginTop: 28 }}>振込先</h2>
      <div style={{ padding: 16, background: "#f3f4f6", borderRadius: 8, lineHeight: 2 }}>
        銀行名：楽天銀行<br />
        銀行コード：0036<br />
        支店名：プリモ支店<br />
        支店コード：273<br />
        口座種別：普通<br />
        口座番号：2736746<br />
        口座名義：イトウカズマサ
      </div>

      <h2 style={{ marginTop: 24 }}>振込名義</h2>
      <input
        type="text"
        value={transferName}
        onChange={(event) => setTransferName(event.target.value)}
        placeholder="例：タスケアイタロウ"
        maxLength={100}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 13,
          border: "1px solid #ccc",
          borderRadius: 8,
          fontSize: 16,
        }}
      />
      <p style={{ fontSize: 13, color: "#666" }}>
        実際に銀行から振り込む際の名義を入力してください。
      </p>

      <p style={{ marginTop: 20 }}>
        振込金額：<strong>{selectedPackage.amount.toLocaleString("ja-JP")}円</strong>
      </p>
      <p>
        ※振込手数料はお客様負担となります。<br />
        ※入金確認後、コインを付与します。<br />
        ※購入コインの有効期限は付与日から180日です。
      </p>

      <button
        onClick={submitOrder}
        disabled={loading}
        style={{
          width: "100%",
          padding: 15,
          marginTop: 16,
          background: "#111827",
          color: "#fff",
          border: 0,
          borderRadius: 8,
          fontSize: 16,
        }}
      >
        {loading ? "申請中..." : "この内容で振込申請する"}
      </button>

      {message && (
        <p style={{ marginTop: 20, padding: 12, background: "#f3f4f6" }}>
          {message}
        </p>
      )}

      <section style={{ marginTop: 32 }}>
        <h2>振込申請履歴</h2>
        {ordersLoading ? (
          <p>履歴を読み込み中...</p>
        ) : orders.length === 0 ? (
          <p>振込申請はまだありません。</p>
        ) : (
          orders.map((order) => (
            <article
              key={order.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 14,
                marginBottom: 10,
              }}
            >
              <strong>{order.coins}コイン</strong>
              <p>{order.amount.toLocaleString("ja-JP")}円</p>
              <p>振込名義：{order.transfer_name || "未登録"}</p>
              <p>
                申請日：
                {new Date(order.created_at).toLocaleString("ja-JP")}
              </p>
              <p>状態：{statusLabel(order.status)}</p>
            </article>
          ))
        )}
      </section>

      <button
        onClick={() => router.push("/account")}
        style={{ marginTop: 20, padding: 10 }}
      >
        マイページへ戻る
      </button>
    </main>
  );
}

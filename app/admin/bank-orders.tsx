
"use client";

import { useState } from "react";

type BankOrder = {
  id: string;
  user_id: string;
  email: string | null;
  transfer_name: string | null;
  package_id: string;
  coins: number;
  amount: number;
  status: string;
  created_at: string;
};

export default function BankOrders({
  initialOrders,
}: {
  initialOrders: BankOrder[];
}) {
  const [orders, setOrders] = useState(initialOrders);
  const [processing, setProcessing] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function handleOrder(id: string, action: "approve" | "reject") {
    if (processing) return;

    setProcessing(id);
    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/bank-orders/${id}/${action}`,
        { method: "POST" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "処理に失敗しました。");
      }

      setOrders((current) =>
        current.map((order) =>
          order.id === id
            ? {
                ...order,
                status: action === "approve" ? "approved" : "rejected",
              }
            : order
        )
      );

      setMessage(
        action === "approve"
          ? "コインを付与しました。"
          : "購入申請を却下しました。"
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "処理に失敗しました。"
      );
    } finally {
      setProcessing(null);
    }
  }

  return (
    <section style={{ marginTop: "32px" }}>
      <h2>銀行振込・購入申請管理</h2>

      {message && (
        <p style={{ padding: "10px", background: "#f1f1f1" }}>
          {message}
        </p>
      )}

      {orders.length === 0 ? (
        <p>購入申請はありません。</p>
      ) : (
        orders.map((order) => (
          <article
            key={order.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "12px",
            }}
          >
            <p>
              <strong>{order.coins}コイン</strong>
              {" / "}
              {order.amount.toLocaleString("ja-JP")}円
            </p>

            <p>
              申請日時：
              {new Date(order.created_at).toLocaleString("ja-JP")}
            </p>
            <p>振込名義：<strong>{order.transfer_name || "未入力（旧申請）"}</strong></p>
            <p>購入者メール：{order.email || "取得できません"}</p>
            <p>ユーザーID：{order.user_id}</p>
            <p>申請ID：{order.id}</p>
            <p>
              状態：
              {order.status === "pending"
                ? "入金確認待ち"
                : order.status === "approved"
                  ? "承認済み"
                  : "却下"}
            </p>

            {order.status === "pending" && (
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  disabled={processing !== null}
                  onClick={() => handleOrder(order.id, "approve")}
                  style={{
                    padding: "10px 16px",
                    border: "none",
                    borderRadius: "6px",
                    background: "#1677d2",
                    color: "#fff",
                  }}
                >
                  {processing === order.id ? "処理中..." : "入金確認・コイン付与"}
                </button>

                <button
                  type="button"
                  disabled={processing !== null}
                  onClick={() => handleOrder(order.id, "reject")}
                  style={{
                    padding: "10px 16px",
                    border: "none",
                    borderRadius: "6px",
                    background: "#b42318",
                    color: "#fff",
                  }}
                >
                  却下する
                </button>
              </div>
            )}
          </article>
        ))
      )}
    </section>
  );
}

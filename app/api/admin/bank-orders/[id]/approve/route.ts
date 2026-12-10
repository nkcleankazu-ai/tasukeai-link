
import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(
  _request: Request,
  context: { params: { id: string } }
) {
  const authClient = createClient();

  const {
    data: { user },
    error: authError,
  } = await authClient.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { error: "ログインしてください。" },
      { status: 401 }
    );
  }

  const { data: admin, error: adminError } = await authClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !admin) {
    return NextResponse.json(
      { error: "管理者権限がありません。" },
      { status: 403 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: "サーバー設定が不足しています。" },
      { status: 500 }
    );
  }

  const adminClient = createSupabaseClient(
    supabaseUrl,
    serviceRoleKey
  );

  const orderId = context.params.id;

  const { data: order, error: orderError } = await adminClient
    .from("bank_coin_orders")
    .select("id, user_id, package_id, coins, amount, status")
    .eq("id", orderId)
    .maybeSingle();

  if (orderError || !order) {
    return NextResponse.json(
      { error: "申請が見つかりません。" },
      { status: 404 }
    );
  }

  if (order.status !== "pending") {
    return NextResponse.json(
      { error: "この申請は処理済みです。" },
      { status: 409 }
    );
  }

  const validPackages: Record<
    string,
    { coins: number; amount: number }
  > = {
    coins_50: { coins: 50, amount: 550 },
    coins_100: { coins: 100, amount: 1100 },
    coins_300: { coins: 300, amount: 3300 },
    coins_550: { coins: 550, amount: 5500 },
  };

  const expected = validPackages[order.package_id];

  if (
    !expected ||
    expected.coins !== order.coins ||
    expected.amount !== order.amount
  ) {
    return NextResponse.json(
      { error: "申請内容が正しくありません。" },
      { status: 400 }
    );
  }

  const { error: grantError } = await adminClient.rpc(
    "grant_paid_coins",
    {
      p_user_id: order.user_id,
      p_amount: order.coins,
      p_description: `銀行振込購入 ${order.coins}コイン`,
      p_idempotency_key: `bank:order:${order.id}`,
    }
  );

  if (grantError) {
    console.error("Bank transfer coin grant failed:", grantError);
    return NextResponse.json(
      { error: "コイン付与に失敗しました。" },
      { status: 500 }
    );
  }

  const { data: updatedOrder, error: updateError } = await adminClient
    .from("bank_coin_orders")
    .update({
      status: "approved",
      approved_at: new Date().toISOString(),
    })
    .eq("id", order.id)
    .eq("status", "pending")
    .select("id")
    .maybeSingle();

  if (updateError) {
    console.error("Bank transfer order update failed:", updateError);
    return NextResponse.json(
      { error: "申請状態の更新に失敗しました。再度確認してください。" },
      { status: 500 }
    );
  }

  if (!updatedOrder) {
    const { data: latestOrder } = await adminClient
      .from("bank_coin_orders")
      .select("status")
      .eq("id", order.id)
      .maybeSingle();

    if (latestOrder?.status === "approved") {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: "申請状態が変更されています。管理画面を再読み込みしてください。" },
      { status: 409 }
    );
  }

  return NextResponse.json({ success: true });
}

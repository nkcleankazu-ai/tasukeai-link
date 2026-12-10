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

  const { data, error } = await adminClient
    .from("bank_coin_orders")
    .update({
      status: "rejected",
    })
    .eq("id", context.params.id)
    .eq("status", "pending")
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Bank order rejection failed:", error);

    return NextResponse.json(
      { error: "却下処理に失敗しました。" },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      { error: "申請が見つからないか、すでに処理済みです。" },
      { status: 409 }
    );
  }

  return NextResponse.json({
    success: true,
  });
}


import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const packages = {
  coins_50: { amount: 550, coins: 50, name: "50コイン" },
  coins_100: { amount: 1100, coins: 100, name: "100コイン" },
  coins_300: { amount: 3300, coins: 300, name: "300コイン" },
  coins_550: { amount: 5500, coins: 550, name: "550コイン" },
} as const;

type PackageId = keyof typeof packages;

export async function POST(request: Request) {
  try {
    const secretKey = process.env.KOMOJU_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json(
        { error: "KOMOJUの決済設定がありません。" },
        { status: 500 }
      );
    }

    const supabase = createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "ログインしてください。" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const product = body?.product as string;

    if (
      !Object.prototype.hasOwnProperty.call(packages, product)
    ) {
      return NextResponse.json(
        { error: "購入商品が正しくありません。" },
        { status: 400 }
      );
    }

    const selected = packages[product as PackageId];
    const orderId = randomUUID();
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://tasukeai-link.vercel.app";

    const response = await fetch(
      "https://komoju.com/api/v1/sessions",
      {
        method: "POST",
        headers: {
          Authorization:
            "Basic " +
            Buffer.from(`${secretKey}:`).toString("base64"),
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          amount: selected.amount,
          currency: "JPY",
          default_locale: "ja",
          return_url: `${siteUrl}/account?payment=success`,
          payment_data: {
            capture: "auto",
            external_order_num: orderId,
          },
          email: user.email || undefined,
          metadata: {
            user_id: user.id,
            product_type: "coin_purchase",
            coins: String(selected.coins),
            package_id: product,
            order_id: orderId,
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.session_url) {
      console.error("KOMOJU session error:", result);
      return NextResponse.json(
        { error: "KOMOJUの決済画面を作成できませんでした。" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      url: result.session_url,
    });
  } catch (error) {
    console.error("KOMOJU checkout error:", error);

    return NextResponse.json(
      { error: "決済画面の準備中にエラーが発生しました。" },
      { status: 500 }
    );
  }
}

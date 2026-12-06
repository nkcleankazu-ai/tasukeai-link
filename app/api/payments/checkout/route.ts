
import Stripe from "stripe";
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
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeKey) {
      return NextResponse.json(
        { error: "決済設定が完了していません。" },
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

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "購入内容が正しくありません。" },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || !("product" in body)) {
      return NextResponse.json(
        { error: "購入内容を選択してください。" },
        { status: 400 }
      );
    }

    const product = (body as { product?: unknown }).product;
    const stripe = new Stripe(stripeKey);

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://tasukeai-link.vercel.app";

    if (product === "membership") {
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        managed_payments: {
          enabled: false,
        },
        customer_email: user.email || undefined,
        line_items: [
          {
            price_data: {
              currency: "jpy",
              unit_amount: 880,
              recurring: { interval: "month" },
              product_data: {
                name: "たすけあいリンク 月額会員",
              },
            },
            quantity: 1,
          },
        ],
        metadata: {
          user_id: user.id,
          product_type: "membership",
          monthly_coins: "150",
        },
        subscription_data: {
          metadata: {
            user_id: user.id,
            product_type: "membership",
            monthly_coins: "150",
          },
        },
        success_url: `${siteUrl}/account?payment=success`,
        cancel_url: `${siteUrl}/account?payment=cancel`,
      } as unknown as Stripe.Checkout.SessionCreateParams);

      return NextResponse.json({ url: session.url });
    }

    if (
      typeof product !== "string" ||
      !Object.prototype.hasOwnProperty.call(packages, product)
    ) {
      return NextResponse.json(
        { error: "商品が見つかりません。" },
        { status: 400 }
      );
    }

    const selected = packages[product as PackageId];

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      managed_payments: {
        enabled: false,
      },
      customer_email: user.email || undefined,
      line_items: [
        {
          price_data: {
            currency: "jpy",
            unit_amount: selected.amount,
            product_data: {
              name: `たすけあいリンク ${selected.name}`,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        user_id: user.id,
        product_type: "coin_purchase",
        coins: String(selected.coins),
        package_id: product,
      },
      success_url: `${siteUrl}/account?payment=success`,
      cancel_url: `${siteUrl}/account?payment=cancel`,
    } as unknown as Stripe.Checkout.SessionCreateParams);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout creation failed:", error);

    return NextResponse.json(
      { error: "決済画面を作成できませんでした。" },
      { status: 500 }
    );
  }
}

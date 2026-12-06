
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!stripeKey || !webhookSecret || !supabaseUrl || !serviceRoleKey) {
    console.error("Stripe webhook environment variables are missing.");
    return NextResponse.json(
      { error: "Webhook設定が完了していません。" },
      { status: 500 }
    );
  }

  const stripe = new Stripe(stripeKey);

  const supabase = createClient(
    supabaseUrl,
    serviceRoleKey
  );

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "署名がありません。" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    const body = await request.text();

    event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );
  } catch (error) {
    console.error("Stripe signature error:", error);
    return NextResponse.json(
      { error: "署名を確認できません。" },
      { status: 400 }
    );
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      if (
        session.mode === "payment" &&
        session.payment_status === "paid" &&
        session.metadata?.product_type === "coin_purchase"
      ) {
        const userId = session.metadata.user_id;
        const coins = Number(session.metadata.coins);

        if (!userId || !Number.isInteger(coins) || coins <= 0) {
          throw new Error("購入情報が正しくありません。");
        }

        const { error } = await supabase.rpc("grant_paid_coins", {
          p_user_id: userId,
          p_amount: coins,
          p_description: `コイン購入 ${coins}コイン`,
          p_idempotency_key: `stripe:checkout:${session.id}`,
        });

        if (error) throw error;
      }
    }

    if (event.type === "invoice.paid") {
      const invoice = event.data.object as Stripe.Invoice;

      const subscriptionId =
        typeof invoice.subscription === "string"
          ? invoice.subscription
          : invoice.subscription?.id;

      if (subscriptionId) {
        const subscription =
          await stripe.subscriptions.retrieve(subscriptionId);

        if (subscription.metadata?.product_type === "membership") {
          const userId = subscription.metadata.user_id;
          const coins = Number(subscription.metadata.monthly_coins);

          if (!userId || !Number.isInteger(coins) || coins <= 0) {
            throw new Error("会員情報が正しくありません。");
          }

          const { error } = await supabase.rpc("grant_paid_coins", {
            p_user_id: userId,
            p_amount: coins,
            p_description: "月額会員特典 150コイン",
            p_idempotency_key: `stripe:invoice:${invoice.id}`,
          });

          if (error) throw error;
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook processing failed:", error);
    return NextResponse.json(
      { error: "コイン付与処理に失敗しました。" },
      { status: 500 }
    );
  }
}

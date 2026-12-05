import Link from "next/link";

export const metadata = {
  title: "清掃・片付けの仕事探し",
  description:
    "たすけあいリンクで清掃、ハウスクリーニング、片付け、不用品整理、運搬などの作業依頼を探せます。仕事を依頼したい人と作業者をつなぐマッチングサービスです。",
  keywords: [
    "清掃 求人",
    "清掃 仕事探し",
    "清掃スタッフ募集",
    "ハウスクリーニング 仕事",
    "片付け 仕事",
    "不用品整理 作業",
    "不用品回収 仕事",
    "運搬 作業員募集",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/cleaning-jobs" },
};

export default function CleaningJobsPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">清掃・片付けの仕事</span>
      <h1>清掃・片付けの仕事探し</h1>

      <p>
        たすけあいリンクは、清掃や片付けなどの作業を依頼したい人と、
        仕事を探している人をつなぐマッチングサービスです。
        掲載中の依頼から、自分に合った作業を探せます。
      </p>

      <section className="section">
        <h2>こんな作業を探している方へ</h2>
        <div className="grid">
          <article className="card">
            <h3>住宅・施設の清掃</h3>
            <p>住宅や施設などの日常清掃に関する作業依頼。</p>
          </article>
          <article className="card">
            <h3>ハウスクリーニング</h3>
            <p>住まいの清掃や片付けなどの依頼。</p>
          </article>
          <article className="card">
            <h3>片付け・整理</h3>
            <p>部屋や倉庫などの整理、片付けの作業。</p>
          </article>
          <article className="card">
            <h3>運搬・お手伝い</h3>
            <p>荷物の移動や運搬など、人手が必要な作業。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>清掃・作業の依頼を探す</h2>
        <p>掲載中の依頼を確認できます。依頼がない場合もあります。</p>
        <Link className="button" href="/requests?category=cleaning">
          清掃の依頼一覧を見る
        </Link>
      </section>

      <section className="section card">
        <h2>清掃や片付けを依頼したい方へ</h2>
        <p>作業内容や希望日などを具体的にして依頼を投稿できます。</p>
        <Link className="button" href="/requests/new">
          依頼を投稿する
        </Link>
      </section>

      <section className="section">
        <h2>関連する仕事探しページ</h2>
        <ul>
          <li><Link href="/jobs">仕事探し・求人・職人募集</Link></li>
          <li><Link href="/craftsmen">職人募集・建設業の仕事探し</Link></li>
          <li><Link href="/outdoor-jobs">外構工事・草刈り・伐採の仕事探し</Link></li>
          <li><Link href="/removal-transport">不用品回収・家具撤去・荷物運搬の依頼</Link></li>
        </ul>
      </section>

      <section className="section">
        <h2>利用前にご確認ください</h2>
        <p>
          作業内容、報酬、場所、日程、必要な道具などを事前に確認してください。
          廃棄物の収集・運搬など許可が必要な作業は、法令に従ってください。
        </p>
        <p><Link href="/safety">安全ガイド</Link></p>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

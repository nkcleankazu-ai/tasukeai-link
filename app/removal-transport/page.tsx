import Link from "next/link";

export const metadata = {
  title: "不用品回収・家具撤去・荷物運搬の依頼｜たすけあいリンク",
  description:
    "不用品の整理、家具や物置の撤去、引っ越しの荷物運び、残置物の片付けなどを依頼したい方へ。たすけあいリンクで作業を手伝える人を探せます。",
  keywords: [
    "不用品回収 依頼",
    "不用品処分 相談",
    "家具 撤去",
    "家具 処分 手伝い",
    "物置 撤去",
    "残置物撤去",
    "部屋 片付け 依頼",
    "荷物 運搬 依頼",
    "引っ越し 手伝い",
    "粗大ごみ 搬出",
    "遺品整理 手伝い",
    "片付け 作業 依頼",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/removal-transport" },
};

export default function RemovalTransportPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">不用品・撤去・運搬</span>
      <h1>不用品回収・家具撤去・荷物運搬の依頼</h1>

      <p>
        たすけあいリンクは、片付けや荷物運びなどを手伝ってほしい人と、
        自分にできることで力になりたい人をつなぐマッチングサービスです。
        家具の移動、部屋の片付け、不用品の整理などの依頼を投稿できます。
      </p>

      <section className="section">
        <h2>こんな作業を依頼したい方へ</h2>
        <div className="grid">
          <article className="card">
            <h3>不用品の整理・片付け</h3>
            <p>部屋や倉庫にある不用品の整理、分別、片付けの手伝い。</p>
          </article>
          <article className="card">
            <h3>家具・物置の撤去</h3>
            <p>家具や物置などの解体・搬出・移動に関する作業。</p>
          </article>
          <article className="card">
            <h3>荷物運搬・引っ越しの手伝い</h3>
            <p>家具や荷物の移動、積み込み、運び出しなど。</p>
          </article>
          <article className="card">
            <h3>残置物・空き家の片付け</h3>
            <p>空き家や退去後の部屋に残った物の整理や片付け。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>片付け・撤去・運搬を依頼する</h2>
        <p>
          作業内容、荷物の量、大きさ、場所、希望日などを具体的に記載して投稿できます。
          写真がある場合は、作業内容を相手に伝える際に役立ちます。
        </p>
        <Link className="button" href="/requests/new">
          作業の依頼を投稿する
        </Link>
      </section>

      <section className="section card">
        <h2>掲載中の作業依頼を探す</h2>
        <p>現在掲載されている作業の依頼を確認できます。</p>
        <Link className="button" href="/requests?category=work">
          作業の依頼一覧を見る
        </Link>
      </section>

      <section className="section">
        <h2>作業を手伝いたい方へ</h2>
        <p>
          掲載中の依頼から、対応できる作業や条件に合うものを探せます。
          作業内容や報酬、運搬方法などを事前に確認してください。
        </p>
        <Link href="/jobs">仕事・作業を探す</Link>
      </section>

      <section className="section">
        <h2>関連ページ</h2>
        <ul>
          <li><Link href="/cleaning-jobs">清掃・片付けの仕事探し</Link></li>
          <li><Link href="/life-support">生活支援・買い物代行・掃除</Link></li>
          <li><Link href="/construction-repair">工事・修理・職人への依頼</Link></li>
          <li><Link href="/craftsmen">職人・作業者向けページ</Link></li>
          <li><Link href="/safety">安全ガイド</Link></li>
        </ul>
        <p>
          廃棄物の収集・運搬や処分には許可等が必要となる場合があります。
          必要な許可を持つ事業者に依頼し、法令に従ってください。
        </p>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

import Link from "next/link";

export const metadata = {
  title: "職人募集・建設業の仕事探し",
  description:
    "たすけあいリンクで建設業、外構工事、清掃、草刈り、伐採、不用品撤去などの仕事依頼を探せます。職人や作業者と仕事を依頼したい人をつなぎます。",
  keywords: [
    "職人募集",
    "建設業 求人",
    "建設業 仕事探し",
    "外構工事 仕事",
    "清掃 求人",
    "草刈り 仕事",
    "伐採 仕事",
    "不用品撤去 作業",
    "家具撤去 仕事",
    "荷物運搬 作業",
    "作業員募集",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/craftsmen" },
};

export default function CraftsmenPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">職人・作業者向け</span>
      <h1>職人募集・建設業の仕事探し</h1>

      <p>
        たすけあいリンクは、仕事を依頼したい人と、仕事を探している職人・作業者をつなぐマッチングサービスです。
        建設、外構工事、清掃、草刈り、伐採、不用品撤去など、さまざまな作業の依頼を探すことができます。
      </p>

      <section className="section">
        <h2>こんな仕事・作業を探している方へ</h2>
        <div className="grid">
          <article className="card">
            <h3>建設・現場作業</h3>
            <p>建設現場での作業や、人手を必要としている仕事。</p>
          </article>
          <article className="card">
            <h3>外構工事</h3>
            <p>外構、庭まわり、住宅まわりの工事や作業。</p>
          </article>
          <article className="card">
            <h3>清掃・片付け</h3>
            <p>住宅や施設の清掃、片付け、運搬などの作業。</p>
          </article>
          <article className="card">
            <h3>草刈り・伐採</h3>
            <p>草刈り、庭木の手入れ、伐採などの作業。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>掲載中の仕事・作業を探す</h2>
        <p>
          現在掲載されている依頼を確認できます。掲載数は時期によって異なります。
        </p>
        <Link className="button" href="/requests?category=work">
          仕事・作業の依頼一覧を見る
        </Link>
      </section>

      <section className="section card">
        <h2>仕事を依頼したい方へ</h2>
        <p>
          作業を手伝ってほしい場合は、依頼内容や条件を具体的にして投稿してください。
        </p>
        <Link className="button" href="/requests/new">
          仕事・作業を依頼する
        </Link>
      </section>

      <section className="section">
        <h2>関連する仕事探しページ</h2>
        <ul>
          <li><Link href="/jobs">仕事探し・求人・職人募集</Link></li>
          <li><Link href="/cleaning-jobs">清掃・片付けの仕事探し</Link></li>
          <li><Link href="/outdoor-jobs">外構工事・草刈り・伐採の仕事探し</Link></li>
          <li><Link href="/removal-transport">不用品回収・家具撤去・荷物運搬の仕事</Link></li>
        </ul>
      </section>

      <section className="section">
        <h2>応募・依頼の前に</h2>
        <p>
          作業内容、報酬、場所、日程、必要な資格や経験などを事前に確認してください。
          資格や許可が必要な作業は、法令に従って行ってください。
        </p>
        <p><Link href="/safety">安全ガイド</Link></p>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

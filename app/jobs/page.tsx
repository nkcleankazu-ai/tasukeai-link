import Link from "next/link";

export const metadata = {
  title: "仕事探し・求人・職人募集",
  description:
    "たすけあいリンクで仕事依頼や作業の募集を探せます。建設、外構工事、清掃、運搬、不用品回収など、仕事を依頼したい人と働きたい人をつなぐサービスです。",
  keywords: [
    "仕事探し",
    "求人",
    "職人募集",
    "建設業 求人",
    "清掃 求人",
    "外構工事 仕事",
    "作業員募集",
    "仕事依頼",
    "不用品回収 仕事",
    "家具撤去 作業",
    "荷物運搬 仕事",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/jobs" },
};

export default function JobsPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">仕事・求人・職人募集</span>
      <h1>仕事を探している方・仕事を依頼したい方へ</h1>
      <p>
        たすけあいリンクは、仕事を依頼したい人と、仕事を探している人・職人をつなぐマッチングサービスです。
        建設、外構工事、清掃、運搬、不用品回収などの作業依頼や、身近な手伝いを探すことができます。
      </p>

      <section className="section">
        <h2>こんな仕事・依頼を探せます</h2>
        <div className="grid">
          <article className="card">
            <h3>建設・現場作業</h3>
            <p>建設現場などで必要な作業や、作業の手伝いに関する依頼。</p>
          </article>
          <article className="card">
            <h3>外構工事・庭まわり</h3>
            <p>外構工事や庭まわりの作業など、技術や人手を必要とする依頼。</p>
          </article>
          <article className="card">
            <h3>清掃・片付け</h3>
            <p>清掃、片付け、運搬などの作業に関する依頼。</p>
          </article>
          <article className="card">
            <h3>日常の作業・お手伝い</h3>
            <p>買い物、用事、料理など、暮らしの中の手助けに関する依頼。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>仕事・作業の依頼を探す</h2>
        <p>
          掲載中の依頼内容や条件を確認して、自分に合う仕事・作業を探してください。
          現在、依頼が掲載されていない場合もあります。
        </p>
        <Link className="button" href="/requests?category=work">
          作業・仕事の依頼一覧を見る
        </Link>
      </section>

      <section className="section card">
        <h2>仕事を依頼したい方へ</h2>
        <p>
          作業を手伝ってほしいときや、仕事を依頼したいときは、内容や条件を具体的にして投稿できます。
        </p>
        <Link className="button" href="/requests/new">
          仕事・作業を依頼する
        </Link>
      </section>

      <section className="section">
        <h2>関連する仕事探しページ</h2>
        <ul>
          <li><Link href="/craftsmen">職人募集・建設業の仕事探し</Link></li>
          <li><Link href="/cleaning-jobs">清掃・片付けの仕事探し</Link></li>
          <li><Link href="/outdoor-jobs">外構工事・草刈り・伐採の仕事探し</Link></li>
          <li><Link href="/removal-transport">不用品回収・家具撤去・荷物運搬の仕事</Link></li>
        </ul>
      </section>

      <section className="section">
        <h2>利用前にご確認ください</h2>
        <p>
          募集内容、報酬、作業場所、日程、必要な資格や経験などは、応募・依頼の前に当事者間で確認してください。
          求人や仕事の掲載数は時期によって異なり、掲載がない場合もあります。
        </p>
        <p><Link href="/safety">安全ガイドを確認する</Link></p>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

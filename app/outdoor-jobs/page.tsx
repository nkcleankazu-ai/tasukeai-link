import Link from "next/link";

export const metadata = {
  title: "外構工事・草刈り・伐採の仕事探し",
  description:
    "たすけあいリンクで外構工事、庭づくり、草刈り、伐採、不用品撤去などの作業依頼を探せます。仕事を依頼したい人と職人・作業者をつなぎます。",
  keywords: [
    "外構工事 仕事",
    "外構工事 求人",
    "草刈り 仕事",
    "草刈り 作業員募集",
    "伐採 仕事",
    "庭仕事 求人",
    "造園 作業員募集",
    "不用品撤去 作業",
    "家具撤去 仕事",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/outdoor-jobs" },
};

export default function OutdoorJobsPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">外構・庭まわりの仕事</span>
      <h1>外構工事・草刈り・伐採の仕事探し</h1>

      <p>
        たすけあいリンクは、外構工事や庭まわりの作業を依頼したい人と、
        仕事を探している職人・作業者をつなぐマッチングサービスです。
        掲載中の依頼から、自分に合った作業を探せます。
      </p>

      <section className="section">
        <h2>こんな仕事・作業を探している方へ</h2>
        <div className="grid">
          <article className="card">
            <h3>外構工事</h3>
            <p>住宅まわりの外構や敷地内の工事・作業。</p>
          </article>
          <article className="card">
            <h3>草刈り・除草</h3>
            <p>敷地や空き地、庭などの草刈り・除草作業。</p>
          </article>
          <article className="card">
            <h3>伐採・庭木の手入れ</h3>
            <p>庭木の手入れや伐採などの作業依頼。</p>
          </article>
          <article className="card">
            <h3>庭まわりの整備</h3>
            <p>庭や敷地まわりの整理、整備に関する作業。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>掲載中の仕事・作業を探す</h2>
        <p>掲載中の依頼を確認できます。依頼がない場合もあります。</p>
        <Link className="button" href="/requests?category=work">
          仕事・作業の依頼一覧を見る
        </Link>
      </section>

      <section className="section card">
        <h2>作業を依頼したい方へ</h2>
        <p>作業内容、場所、希望日などを具体的にして依頼を投稿できます。</p>
        <Link className="button" href="/requests/new">
          仕事・作業を依頼する
        </Link>
      </section>

      <section className="section">
        <h2>関連する仕事探しページ</h2>
        <ul>
          <li><Link href="/jobs">仕事探し・求人・職人募集</Link></li>
          <li><Link href="/craftsmen">職人募集・建設業の仕事探し</Link></li>
          <li><Link href="/cleaning-jobs">清掃・片付けの仕事探し</Link></li>
          <li><Link href="/removal-transport">不用品回収・家具撤去・荷物運搬の依頼</Link></li>
        </ul>
      </section>

      <section className="section">
        <h2>利用前にご確認ください</h2>
        <p>
          作業内容、報酬、場所、日程、必要な資格や経験などを事前に確認してください。
          伐採や工事など、資格・許可・安全対策が必要な作業は法令に従ってください。
        </p>
        <p><Link href="/safety">安全ガイド</Link></p>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

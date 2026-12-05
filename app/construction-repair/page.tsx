
import Link from "next/link";

export const metadata = {
  title: "工事・修理・職人への依頼｜たすけあいリンク",
  description:
    "工事や修理、外構工事、住宅まわりの作業、不用品撤去や荷物運搬などを依頼したい方へ。たすけあいリンクで職人や作業を手伝える人を探せます。",
  keywords: [
    "工事 依頼",
    "工事を頼みたい",
    "職人 探し",
    "職人 マッチング",
    "修理 依頼",
    "住宅 修理",
    "外構工事 依頼",
    "建設工事 依頼",
    "作業 依頼",
    "業者 探し",
    "仕事を依頼 職人",
    "不用品撤去 依頼",
    "家具 撤去",
    "荷物運搬 手伝い",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/construction-repair" },
};

export default function ConstructionRepairPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">工事・修理・職人探し</span>
      <h1>工事・修理・職人への依頼</h1>

      <p>
        たすけあいリンクは、作業や工事を依頼したい人と、
        自分にできることで力になりたい人をつなぐマッチングサービスです。
        工事、修理、外構、住宅まわりの作業などの依頼を投稿できます。
      </p>

      <section className="section">
        <h2>こんな工事・作業の依頼に</h2>
        <div className="grid">
          <article className="card">
            <h3>外構工事</h3>
            <p>庭まわり、敷地内の整備、外構に関する作業。</p>
          </article>
          <article className="card">
            <h3>住宅まわりの修理</h3>
            <p>住宅や設備まわりの修理・補修に関する相談。</p>
          </article>
          <article className="card">
            <h3>建設・現場作業</h3>
            <p>建設現場や住宅まわりで人手が必要な作業。</p>
          </article>
          <article className="card">
            <h3>庭・敷地の整備</h3>
            <p>草刈り、伐採、片付けなどの作業。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>工事や作業を依頼したい方へ</h2>
        <p>
          依頼したい内容、場所、希望日、予算などを具体的に記載して投稿できます。
        </p>
        <Link className="button" href="/requests/new">
          工事・作業を依頼する
        </Link>
      </section>

      <section className="section card">
        <h2>掲載中の依頼を探す</h2>
        <p>現在掲載されている作業の依頼を確認できます。</p>
        <Link className="button" href="/requests?category=work">
          工事・作業の依頼一覧を見る
        </Link>
      </section>

      <section className="section">
        <h2>職人・作業者を探している方へ</h2>
        <p>
          依頼内容や条件を確認し、対応できる人からの応募を待つことができます。
          応募状況や対応できる人の有無は依頼によって異なります。
        </p>
        <Link href="/craftsmen">職人・作業者向けページを見る</Link>
      </section>

      <section className="section">
        <h2>関連ページ</h2>
        <ul>
          <li><Link href="/jobs">仕事探し・求人</Link></li>
          <li><Link href="/outdoor-jobs">外構工事・草刈り・伐採</Link></li>
          <li><Link href="/life-support">生活支援・買い物代行・掃除</Link></li>
          <li><Link href="/removal-transport">不用品回収・家具撤去・荷物運搬</Link></li>
          <li><Link href="/safety">安全ガイド</Link></li>
        </ul>
        <p>
          資格や許可が必要な工事・作業は、法令に従って依頼・対応してください。
        </p>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

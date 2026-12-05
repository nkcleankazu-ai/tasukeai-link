import Link from "next/link";

export const metadata = {
  title: "生活支援・買い物代行・掃除のお手伝い",
  description:
    "買い物代行、掃除、片付け、家具移動、料理、日常の用事など、暮らしの困りごとを依頼したい人と手伝いたい人をつなぐ、たすけあいリンクの生活支援ページです。",
  keywords: [
    "生活支援 依頼",
    "生活支援サービス",
    "助け合い マッチング",
    "買い物代行",
    "買い物 お手伝い",
    "掃除 手伝い",
    "掃除 依頼",
    "片付け 手伝い",
    "家具移動 手伝い",
    "家事 お手伝い",
    "日常生活 支援",
    "困りごと 相談",
    "不用品整理 手伝い",
    "たすけあいリンク",
  ],
  alternates: { canonical: "/life-support" },
};

export default function LifeSupportPage() {
  return (
    <main className="container" style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
      <span className="tag">地域・生活支援</span>
      <h1>生活支援・買い物代行・掃除のお手伝い</h1>

      <p>
        たすけあいリンクは、日常生活の困りごとを誰かに手伝ってほしい人と、
        自分にできることで力になりたい人をつなぐ助け合いマッチングサービスです。
        買い物、掃除、片付け、家具移動、料理、用事などの依頼を投稿・検索できます。
      </p>

      <section className="section">
        <h2>こんな生活の困りごとを相談できます</h2>
        <div className="grid">
          <article className="card">
            <h3>買い物代行・買い物のお手伝い</h3>
            <p>食料品や日用品の買い物、買い物先への付き添いなど。</p>
          </article>
          <article className="card">
            <h3>掃除・片付け</h3>
            <p>部屋の掃除、整理整頓、身の回りの片付けなど。</p>
          </article>
          <article className="card">
            <h3>家具移動・荷物運び</h3>
            <p>家具の配置換え、荷物の移動、引っ越し時の簡単な手伝いなど。</p>
          </article>
          <article className="card">
            <h3>料理・家事のお手伝い</h3>
            <p>調理や日常の家事など、手助けが必要な作業。</p>
          </article>
          <article className="card">
            <h3>日常の用事・ちょっとした手伝い</h3>
            <p>暮らしの中で人手が必要な用事や作業。</p>
          </article>
        </div>
      </section>

      <section className="section card">
        <h2>手伝ってくれる人・支援の依頼を探す</h2>
        <p>
          掲載中の依頼から、内容や条件を確認できます。
          希望する依頼が掲載されていない場合もあります。
        </p>
        <div className="row">
          <Link className="button" href="/requests?category=shopping">
            買い物のお手伝いを探す
          </Link>
          <Link className="button secondary" href="/requests?category=cleaning">
            掃除・片付けを探す
          </Link>
          <Link className="button secondary" href="/requests?category=errands">
            日常の用事を探す
          </Link>
        </div>
      </section>

      <section className="section card">
        <h2>困りごとを依頼したい方へ</h2>
        <p>
          手伝ってほしい内容、場所、希望日、条件などを具体的にして依頼を投稿できます。
          個人情報や住所などは、公開範囲に注意してやり取りしてください。
        </p>
        <Link className="button" href="/requests/new">
          生活支援の依頼を投稿する
        </Link>
      </section>

      <section className="section">
        <h2>助け合いに参加したい方へ</h2>
        <p>
          自分にできることや対応できる条件に合う依頼を探し、内容を確認して応募できます。
          依頼の掲載状況や対応できる人の有無は、地域や時期によって異なります。
        </p>
        <Link href="/requests">掲載中の依頼を見る</Link>
      </section>

      <section className="section">
        <h2>関連ページ</h2>
        <ul>
          <li><Link href="/jobs">仕事探し・求人・職人募集</Link></li>
          <li><Link href="/cleaning-jobs">清掃・片付けの仕事探し</Link></li>
          <li><Link href="/removal-transport">不用品回収・家具撤去・荷物運搬の依頼</Link></li>
          <li><Link href="/construction-repair">工事・修理・職人への依頼</Link></li>
          <li><Link href="/safety">安全ガイド</Link></li>
        </ul>
        <p><Link href="/">たすけあいリンク トップページへ戻る</Link></p>
      </section>
    </main>
  );
}

import Analytics from "./Analytics";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import Water from "./Water";

const images = `${process.env.PAGES_BASE_PATH ?? ""}/assets/images`;

function Phone({ position }: { position: "header" | "contact" | "mobile" }) {
  const number = "080-2597-4277";
  const [prefix, middle, last] = number.split("-");
  return (
    <a
      className={`${position}-phone phone-number`}
      data-phone-position={position}
      href={`tel:${number.replaceAll("-", "")}`}
      aria-label={`電話 ${number}`}
    >
      <span>{`${prefix}-`}</span>
      <wbr />
      <span>{`${middle}-`}</span>
      <wbr />
      <span>{last}</span>
    </a>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="shop-name">
      <header className="hero-header">
        <Phone position="header" />
      </header>
      <Water />
      <div className="hero-center">
        <h1 id="shop-name" className="shop-name">
          <span className="shop-descriptor">四季の家庭料理</span>
          <Image
            className="wordmark"
            src={`${images}/wordmark.svg`}
            width={360}
            height={650}
            alt="九州路"
            preload
          />
        </h1>
        <p className="hero-location">新高円寺</p>
      </div>
      <div className="hero-bottom" aria-hidden="true">
        <span></span>
      </div>
    </section>
  );
}

function Prologue() {
  return (
    <section className="prologue" aria-labelledby="prologue-title">
      <h2 id="prologue-title" aria-label="別府の味を、いつもの一皿に。">
        <span className="verse-fragment" aria-hidden="true">
          別府の
        </span>
        <span className="verse-fragment" aria-hidden="true">
          味を、
        </span>
        <br />
        <span className="verse-fragment" aria-hidden="true">
          いつもの
        </span>
        <span className="verse-fragment" aria-hidden="true">
          一皿に。
        </span>
      </h2>
      <p>
        とり天、うす焼き、季節の惣菜。
        <br />
        ふるさとの料理を囲む、
        <br />
        新高円寺のひととき。
      </p>
    </section>
  );
}

function About() {
  return (
    <section
      className="about section-container"
      id="about"
      aria-labelledby="about-title"
    >
      <figure className="about-photo">
        <Image
          src={`${images}/kyushuji-kobachi-1080.webp`}
          width={1080}
          height={608}
          alt="青い器に盛った九州路の梅水晶の小鉢"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="about-content">
        <p className="eyebrow">四季の家庭料理</p>
        <h2 id="about-title">
          なじみの味に、
          <br />
          心ほどける。
        </h2>
        <p>
          別府の名物と、日々の家庭料理。
          <br />
          新高円寺の九州路は、
          <br />
          そのどちらも楽しめるお店です。
          <br />
          <br />
          いつもの食事にも、
          <br />
          ゆっくり過ごしたい夜にも。
          <br />
          思い思いの時間をお過ごしください。
        </p>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section
      className="menu section-container"
      id="menu"
      aria-labelledby="menu-title"
    >
      <div className="section-heading">
        <p className="eyebrow">お料理</p>
        <h2 id="menu-title">
          別府の名物と、
          <br />
          季節の惣菜。
        </h2>
      </div>
      <article className="dish-feature toriten-layout" id="toriten">
        <figure className="toriten-photo">
          <Image
            src={`${images}/kyushuji-toriten-landscape.webp`}
            width={1080}
            height={677}
            alt="白い器に盛った九州路のとり天とポン酢"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="dish-copy">
          <span className="dish-kicker">別府の名物</span>
          <h3>とり天</h3>
          <p>
            別府で親しまれてきた、とり天。
            <br />
            ポン酢を添えて、さっぱりと。
            <br />
            九州路で味わっていただきたい一皿です。
          </p>
        </div>
      </article>
      <article className="usuyaki text-dish" id="usuyaki">
        <span className="dish-kicker">もうひとつの名物</span>
        <h3>うす焼き</h3>
        <p>
          薄い生地に、青ねぎとかつおの旨み。
          <br />
          しょうゆで仕上げる、素朴な一枚。
          <br />
          とり天と並ぶ、九州路の名物です。
        </p>
      </article>
      <div className="menu-secondary">
        <article className="deli" id="deli">
          <div className="secondary-copy">
            <h3>こだわりの惣菜</h3>
            <p>
              大鉢に並ぶ、日々の家庭料理。
              <br />
              食卓になじむ味を、ひと皿ずつ。
            </p>
          </div>
          <figure>
            <Image
              src={`${images}/kyushuji-deli-counter-1080.webp`}
              alt="カウンターに並ぶ九州路の大鉢の惣菜"
              width={1080}
              height={608}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </article>
      </div>
    </section>
  );
}

function Space() {
  return (
    <section className="space" id="space" aria-labelledby="space-title">
      <div className="section-container space-layout">
        <div className="space-copy">
          <h2 id="space-title">
            暖簾の先に、
            <br />
            いつもの九州路。
          </h2>
          <p>
            提灯の灯りと、店名を染めた暖簾。
            <br />
            新高円寺の街角で、お待ちしています。
          </p>
        </div>
        <figure className="space-photo">
          <Image
            src={`${images}/kyushuji-store-square.jpg`}
            alt="夜に灯る九州路の看板と提灯"
            width={1080}
            height={1080}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}

function Info() {
  return (
    <section
      className="info section-container"
      id="info"
      aria-labelledby="info-title"
    >
      <div className="info-copy">
        <p className="eyebrow">お店へのご案内</p>
        <h2 id="info-title">店舗案内</h2>
        <dl>
          <div>
            <dt>店名</dt>
            <dd>四季の家庭料理 九州路</dd>
          </div>
          <div>
            <dt>住所</dt>
            <dd>
              <span className="postcode">〒166-0011</span>
              <br />
              東京都杉並区梅里1丁目8−14
              <br />
              新高円寺パールマンション
            </dd>
          </div>
          <div>
            <dt>最寄り駅</dt>
            <dd>
              東京メトロ丸ノ内線
              <br />
              新高円寺駅
            </dd>
          </div>
          <div>
            <dt>営業のご案内</dt>
            <dd>
              営業日・お席については、
              <br />
              お電話にてお問い合わせください。
            </dd>
          </div>
        </dl>
        <div className="access-map">
          <iframe
            title="九州路へのアクセス地図（東京都杉並区梅里1-8-14）"
            src="https://www.google.com/maps?q=九州路%20東京都杉並区梅里1-8-14&amp;z=16&amp;output=embed"
            width={440}
            height={220}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      <figure className="exterior-photo">
        <Image
          src={`${images}/kyushuji-exterior.jpg`}
          alt="九州路の入口。赤茶色の暖簾に白い縦書きの店名"
          width={1080}
          height={1440}
          loading="lazy"
          decoding="async"
        />
      </figure>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Analytics />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "@id": "https://kyusyuji-koenji.com/#restaurant",
            name: "四季の家庭料理 九州路",
            alternateName: "九州路",
            url: "https://kyusyuji-koenji.com/",
            telephone: "+81-80-2597-4277",
            servesCuisine: ["日本料理", "別府の郷土料理"],
            image: ["kyushuji-toriten-landscape.webp", "kyushuji-store-square.jpg",
              "kyushuji-kobachi-1080.webp"].map(file => "https://kyusyuji-koenji.com/assets/images/" + file),
            address: {
              "@type": "PostalAddress",
              postalCode: "166-0011",
              addressCountry: "JP",
              addressRegion: "東京都",
              addressLocality: "杉並区",
              streetAddress: "梅里1丁目8−14 新高円寺パールマンション",
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <Hero />
        <Prologue />
        <About />
        <Menu />
        <Space />
        <Info />
      </main>

      <footer className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-main">
          <h2 id="contact-title">お問い合わせ</h2>
          <Phone position="contact" />
          <p className="contact-name">四季の家庭料理 九州路</p>
        </div>
        <details className="analytics-note">
          <summary>アクセス解析について</summary>
          <p>当サイトでは、サイトの改善のため、Google アナリティクスを利用しています。Google は Cookie を使い、閲覧ページや参照元、電話ボタンのクリックなどを収集します。通話内容は取得しません。</p>
          <p><a href="https://policies.google.com/technologies/partner-sites?hl=ja">Google によるデータの利用</a> ／ <a href="https://tools.google.com/dlpage/gaoptout?hl=ja">計測を無効にする方法</a></p>
        </details>
        <p className="copyright">© 九州路</p>
      </footer>

      <Phone position="mobile" />
      <ScrollReveal />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollMotion } from "@/app/components/scrollMotion";

export const metadata: Metadata = {
  alternates: { canonical: "https://tomokiota.vercel.app/" },
  other: { "page-type": "service", "site-kind": "other" },
};

const pages = [
  { href: "/profile", label: "プロフィール" },
  { href: "/skills", label: "スキル" },
  { href: "/products", label: "制作物" },
  { href: "/career", label: "経歴" },
  { href: "/contact", label: "お問い合わせ" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={diagonal ? "M6 18 18 6M8 6h10v10" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="portfolio-home" data-type="service" data-radius="soft" data-buttons="tonal" data-motion="">
      <ScrollMotion />
      <header className="home-header">
        <div className="wrap home-header-bar">
          <a className="home-skip" href="#main-content">本文へスキップ</a>
          <Link className="home-brand" href="/" aria-current="page">
            <span className="home-mark" aria-hidden="true" />
            <span lang="en">Tomoki Ota</span>
          </Link>
          <nav className="home-nav" aria-label="メインナビゲーション">
            <Link href="/products">制作物</Link>
            <Link href="/skills">スキル</Link>
            <Link href="/contact">お問い合わせ</Link>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {/* Service portfolio: blush-sage-slate, split hero, dark band and word-highlight. */}
        <section className="hero hero--split home-hero" data-enter="" aria-labelledby="home-title">
          <div className="wrap home-hero-grid">
            <div className="home-hero-copy">
              <h1 id="home-title">
                <span>Tomoki</span><span>Ota.</span>
              </h1>
              <div className="home-hero-details">
                <p className="home-name">フルスタックエンジニア</p>
                <p className="home-lead">大阪出身。Goが得意です。これまでの仕事と個人の制作物を紹介します。</p>
                <div className="home-actions">
                  <Link className="btn home-button" href="/portfolio">
                    ポートフォリオを見る <Arrow />
                  </Link>
                  <Link className="btn home-button home-button-secondary" href="/profile">
                    プロフィールを見る
                  </Link>
                </div>
              </div>
            </div>
            <div className="hero__media home-portrait" data-visual="" data-enter-media="">
              <Image
                src="/img/avatar.webp"
                alt="Tomoki Otaのポートレート"
                data-source="client"
                data-subject="portrait"
                fill
                priority
                sizes="(max-width: 327px) calc(100vw - 48px), (max-width: 639px) 240px, (max-width: 1023px) 320px, 360px"
              />
            </div>
          </div>
        </section>

        <section className="home-work" aria-labelledby="home-work-title">
          <div className="wrap">
            <div className="home-work-heading">
              <h2 id="home-work-title">つくったもの。</h2>
              <Link className="home-work-all" href="/products">制作物をすべて見る <Arrow /></Link>
            </div>
            <div className="home-work-grid">
              <a className="home-work-item home-work-book" href="https://www.c-r.com/book/detail/1595">
                <span className="home-work-kind">書籍</span>
                <strong>htmx<br />入門</strong>
                <span>JavaScriptレスの動的UI開発</span>
                <Image src="https://www.c-r.com/book/images/l/86354-469-7_l.jpg" alt="" width={250} height={355} unoptimized />
              </a>
              <a className="home-work-item home-work-app" href="https://apps.apple.com/jp/app/pinto-%E3%83%9C%E3%83%AB%E3%83%80%E3%83%AA%E3%83%B3%E3%82%B0%E3%81%AE%E8%AA%B2%E9%A1%8C%E4%BD%9C%E6%88%90/id6838287161">
                <span className="home-work-kind">iPhoneアプリ</span>
                <strong>Pinto</strong>
                <span>ボルダリングの課題作成</span>
              </a>
              <a className="home-work-item home-work-code" href="https://github.com/tomo1227/wifi-butler">
                <span className="home-work-kind">macOSアプリ</span>
                <strong>WiFi<br />Butler</strong>
                <span>Wi-Fiの監視と再接続</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section home-interests" data-moment="word-highlight" aria-labelledby="home-interests-title">
          <div className="wrap home-interests-grid">
            <div className="home-interests-copy">
              <h2 id="home-interests-title">写真と旅</h2>
              <p className="home-statement">
                <span>趣味はカメラと旅行。</span>{" "}
                <span>これまでに40か国以上を</span>
                <span>訪れました。</span>
              </p>
              <a className="home-text-link" href="https://tomokiota.com/">
                写真サイトを見る <Arrow diagonal />
              </a>
            </div>
            <div className="home-moon" data-visual="">
              <Image
                src="/img/top_page_bg_base.jpg"
                alt="暗い空に浮かぶ満月"
                data-source="client"
                data-subject="moon"
                fill
                sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(100vw - 96px), 55vw"
              />
              <svg className="home-viewfinder" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M8 25V8h17 M75 8h17v17 M92 75v17H75 M25 92H8V75" />
              </svg>
            </div>
          </div>
        </section>
      </main>
      <footer className="closing home-footer">
        <div className="wrap">
          <div className="home-footer-callout">
            <h2>仕事と制作物</h2>
            <Link className="btn home-button" href="/portfolio">
              ポートフォリオを見る <Arrow />
            </Link>
          </div>
          <nav className="home-directory" aria-label="ポートフォリオのページ一覧">
            <Link className="home-brand" href="/">
              <span className="home-mark" aria-hidden="true" />
              <span lang="en">Tomoki Ota</span>
            </Link>
            <ul>
              {pages.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}

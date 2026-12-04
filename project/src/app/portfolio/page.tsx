import type { Metadata } from "next";
import Link from "next/link";
import { ScrollMotion } from "../components/scrollMotion";
import { SiteNavigation } from "../components/siteNavigation";

export const metadata: Metadata = {
  title: "ポートフォリオ",
};

export default function Page() {
  return (
    <div className="portfolio-wrapper site-page">
      <SiteNavigation />
      <ScrollMotion />
      <h1 id="portfolio-title">ポートフォリオ</h1>
      <div className="portfolio-links">
        <div className="portfolio-contents">
          <Link href="/profile">プロフィール</Link>
        </div>
        <div className="portfolio-contents">
          <Link href="/skills">スキル</Link>
        </div>
        <div className="portfolio-contents">
          <Link href="/products">制作物</Link>
        </div>
        <div className="portfolio-contents">
          <Link href="/career">経歴</Link>
        </div>
        <div className="portfolio-contents">
          <Link href="/contact">お問い合わせ</Link>
        </div>
      </div>
    </div>
  );
}

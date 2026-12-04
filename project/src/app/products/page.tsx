import type { Metadata } from "next";
import { BlogCard } from "@/app/components/ui/blogCard";
import { ScrollMotion } from "@/app/components/scrollMotion";
import { SiteNavigation } from "@/app/components/siteNavigation";

export const metadata: Metadata = {
  title: "制作物",
};

export default function Page() {
  return (
    <div className="products-wrapper site-page">
      <SiteNavigation />
      <ScrollMotion />
      <div className="products-contents">
        <h1 id="products-title">制作物</h1>
        <div className="product-lists">
          <div className="product-item">
            <BlogCard
              url="https://www.c-r.com/book/detail/1595"
              ogp="https://www.c-r.com/book/images/l/86354-469-7_l.jpg"
              favicon="https://www.c-r.com/images/favicon.ico"
              title="JavaScriptレスの動的UI開発 htmx入門"
              description="htmxの基礎からサンプルアプリの開発までを解説した書籍です。"
              width={250}
              height={355}
              unoptimized
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://apps.apple.com/jp/app/pinto-%E3%83%9C%E3%83%AB%E3%83%80%E3%83%AA%E3%83%B3%E3%82%B0%E3%81%AE%E8%AA%B2%E9%A1%8C%E4%BD%9C%E6%88%90/id6838287161"
              displayUrl="apps.apple.com"
              ogp="https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9d/5c/ee/9d5cee91-90a6-2dac-a96a-bc4602c23346/Placeholder.mill/1200x630wa.jpg"
              favicon="https://apps.apple.com/assets/favicon/favicon-32.png"
              title="Pinto - ボルダリングの課題作成"
              description="壁の写真からボルダリングの課題を作成・管理し、仲間と共有できるiPhoneアプリです。"
              width={250}
              height={131}
              unoptimized
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://github.com/tomo1227/wifi-butler"
              ogp="https://opengraph.githubassets.com/1/tomo1227/wifi-butler"
              favicon="https://github.githubassets.com/favicons/favicon-dark.png"
              title="WiFi Butler"
              description="Wi-Fiの監視や再接続、認証ページへのアクセスをサポートするmacOSメニューバーアプリです。"
              width={1200}
              height={600}
              unoptimized
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://github.com/tomo1227/kagayaki"
              ogp="https://opengraph.githubassets.com/1/tomo1227/kagayaki"
              favicon="https://github.githubassets.com/favicons/favicon-dark.png"
              title="kagayaki"
              description="Shikiを使ってコードのシンタックスハイライトを行うrehypeプラグインです。"
              width={1200}
              height={600}
              unoptimized
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://pathy.jp/"
              ogp="https://pathy.jp/static/assets/img/ogp/ogp.png"
              favicon="https://pathy.jp/static/assets/favicon.ico"
              title="Tomoki Ota's Blog"
              description="フロントエンドからバックエンドまで日々の開発で得た知見や最新の技術トレンドを発信します。"
              width={250}
              height={250}
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://tomokiota.com/"
              ogp="https://tomokiota.com/opengraph-image.png?198f1afa7cb526e9"
              favicon="https://tomokiota.com/favicon.ico"
              title="tomokiota.com"
              description="The Official Website of Tomoki Ota, Traveler and Photographer."
              width={250}
              height={250}
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://tomomon.jp/"
              ogp="https://tomomon.jp/wp-content/themes/cocoon-master/screenshot.jpg"
              favicon="https://tomomon.jp/wp-content/uploads/2020/12/cropped-1_Primary_logo_on_transparent_273x67-32x32.png"
              title="とももん Official Website"
              description="NEWS カテゴリ別の最新記事 YouTube とももんちゃんねる このカテゴリをもっと読む 旅行 このカテゴリをもっと読む プログラミング このカテゴリをもっと読む その他 このカテゴリをもっと読む"
              width={100}
              height={100}
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://crates.io/crates/helpman/"
              ogp="/img/helpman.png"
              favicon="https://crates.io/favicon.ico"
              title="helpman(deprecated)"
              description="MarkdwonでメモをかけるCLIアプリケーション"
              width={100}
              height={100}
            />
          </div>
          <div className="product-item">
            <BlogCard
              url="https://github.com/tomo1227/pathy/"
              ogp="/img/pathy.png"
              favicon="https://github.githubassets.com/favicons/favicon-dark.png"
              title="Pathy(EOL)"
              description="ブラウザ上で動くシンプルマークダウンブログサイト"
              width={300}
              height={300}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

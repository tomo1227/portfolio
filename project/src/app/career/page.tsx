import type { Metadata } from "next";
import { ScrollMotion } from "../components/scrollMotion";
import { SiteNavigation } from "../components/siteNavigation";

export const metadata: Metadata = {
  title: "経歴",
};

export default function Page() {
  return (
    <div>
      <div className="career-wrapper site-page">
        <SiteNavigation />
        <ScrollMotion />
        <h1 id="career-title">経歴</h1>
        <div className="career-contents">
          <p>
            1996年12月27日、大阪市に生まれる。追手門学院小学校を経て、大阪星光学院中学校・高等学校で学び、同志社大学理工学部を卒業。卒業後、サブスクリプション関連のベンチャー企業で約2年間、サブスク管理プラットフォームの開発に携わる。その後、KINTOテクノロジーズ株式会社に入社し、KINTOの決済システムのシステムエンジニア(SE)として半年間勤務。現在は、某大手会社にてクラウドサービスの開発を担当し、さらなる技術革新に貢献している。
          </p>
        </div>
      </div>
    </div>
  );
}

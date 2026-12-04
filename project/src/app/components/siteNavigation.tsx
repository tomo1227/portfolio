import Link from "next/link";

const links = [
  { href: "/portfolio", label: "ポートフォリオ" },
  { href: "/products", label: "制作物" },
  { href: "/skills", label: "スキル" },
  { href: "/contact", label: "お問い合わせ" },
];

export function SiteNavigation() {
  return (
    <header className="site-navigation">
      <Link className="site-navigation-brand" href="/">Tomoki Ota</Link>
      <nav aria-label="メインナビゲーション">
        {links.map(({ href, label }) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}

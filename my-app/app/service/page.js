import Link from "next/link";

export default function Service() {
  return (
    <div>
      Service
      <Link href="/service/app-dev">App Development</Link>
      <Link href="/service/web-dev">Web development</Link>
      <Link href="/">App/WebDesign</Link>
      <Link href="/service/seo">SEO</Link>
    </div>
  )
}
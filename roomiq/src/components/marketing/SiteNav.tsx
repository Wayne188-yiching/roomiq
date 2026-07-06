import Link from "next/link";
import { Button } from "@/components/ui";

export function SiteNav() {
  return (
    <nav className="relative max-w-[1296px] mx-auto px-12 py-6 flex items-center justify-between">
      <div className="flex items-center gap-10">
        <Link
          href="/"
          className="font-serif text-2xl font-medium tracking-tight text-text-primary"
        >
          Room<span className="text-accent-default">IQ</span>
          <span className="text-accent-default">.</span>
        </Link>
        <div className="flex gap-7">
          {["怎麼運作", "範例報告", "價格", "FAQ"].map((label) => (
            <a
              key={label}
              href="#"
              className="text-[14px] text-text-secondary font-medium hover:text-text-primary transition-colors duration-fast"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="md">
          登入
        </Button>
        <Link href="/estimate/questionnaire">
          <Button
            className="bg-text-primary hover:bg-text-primary/90 active:bg-text-primary/80"
            size="md"
          >
            開始估算
          </Button>
        </Link>
      </div>
    </nav>
  );
}

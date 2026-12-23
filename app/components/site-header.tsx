import { Link } from "react-router";
import { profile } from "../data/profile";
import { ThemeSwitch } from "./theme-switch";

const item = "inline-flex min-h-11 min-w-11 items-center justify-center hover:underline underline-offset-4";

export function SiteHeader() {
  return (
    <header className="band no-print">
      <div className="page flex items-center justify-between gap-x-2 py-3 text-base">
      <Link to="/" prefetch="intent" viewTransition className={`${item} font-semibold`}>
        {profile.name}
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-6">
        <Link to="/work/uplifta" prefetch="intent" viewTransition className={item}>
          Work
        </Link>
        <Link to="/cv" prefetch="intent" viewTransition className={item}>
          CV
        </Link>
        <ThemeSwitch />
      </nav>
      </div>
    </header>
  );
}

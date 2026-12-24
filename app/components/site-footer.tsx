import { Link } from "react-router";
import { profile } from "../data/profile";
import { CopyEmail } from "./copy-email";
import { VisitCount } from "./visit-count";

const item = "link-band inline-flex min-h-11 items-center";

export function SiteFooter() {
  return (
    <footer id="contact" className="no-print mt-28 band">
      <div className="page py-16 sm:py-24">
        <h2 className="title-1">Let’s talk</h2>
        <p className="mt-5 text-on-band-soft">
          {profile.availability}, based in {profile.location}.
        </p>
        {profile.email && (
          <div className="mt-8">
            <CopyEmail email={profile.email} />
          </div>
        )}
        <ul className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-1">
          {profile.linkedin && (
            <li>
              <a className={item} href={profile.linkedin}>
                LinkedIn
              </a>
            </li>
          )}
          <li>
            <a className={item} href={profile.github}>
              GitHub
            </a>
          </li>
          <li>
            <Link className={item} to="/cv" prefetch="intent" viewTransition>
              CV
            </Link>
          </li>
        </ul>
        <VisitCount />
      </div>
    </footer>
  );
}

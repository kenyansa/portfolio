import { Link } from "react-router";
import { profile } from "../data/profile";
import { CopyEmail } from "./copy-email";

const item = "link inline-flex min-h-11 items-center";

export function SiteFooter() {
  return (
    <footer id="contact" className="no-print mt-24 border-t border-line">
      <div className="page py-12">
        <h2 className="title-2">Get in touch</h2>
        <p className="mt-3">
          {profile.availability}, based in {profile.location}.
        </p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          {profile.email && (
            <li>
              <CopyEmail email={profile.email} />
            </li>
          )}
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
      </div>
    </footer>
  );
}

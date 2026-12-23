import { Link, type MetaFunction } from "react-router";

export const meta: MetaFunction = () => [
  { title: "Page not found | Justine Kenyansa" },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <div className="band">
      <div className="page py-24 sm:py-36"><h1 className="title-1">This page does not exist</h1>
      <p className="mt-6">
        The link may be old or mistyped.{" "}
        <Link className="link-band" to="/">
          Go to the home page
        </Link>
      </p></div>
    </div>
  );
}

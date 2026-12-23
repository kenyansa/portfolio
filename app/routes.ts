import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("work/uplifta", "routes/uplifta.tsx"),
  route("cv", "routes/cv.tsx"),
  route("404", "routes/not-found.tsx"),
  route("*", "routes/not-found.tsx", { id: "catch-all" }),
] satisfies RouteConfig;

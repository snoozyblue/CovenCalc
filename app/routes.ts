import type { RouteConfig } from "@react-router/dev/routes";
import { index, layout, route } from "@react-router/dev/routes";

export default [
  layout("layouts/sidebar.tsx", [
    index("routes/home.tsx"),
    route("reference", "routes/RitualReference.tsx"),
    route("calculator", "routes/RitualCalculator.tsx"),
    route("about", "routes/about.tsx"),
    route("changelog", "routes/changelog.tsx"),
    route("sign-in", "routes/SignIn.tsx"),
    route("sign-up", "routes/CreateAccount.tsx"),
    route("displaySingleRitual", "routes/DisplaySingleRitual.tsx"),
    route("displaySearchResults", "routes/DisplaySearchResults.tsx"),
    route("profile", "routes/UserProfile.tsx"),
    route("createcoven", "routes/CreateCoven.tsx"),
  ]),
] satisfies RouteConfig;

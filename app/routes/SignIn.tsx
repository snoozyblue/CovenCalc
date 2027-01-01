import type { Route } from "./+types/home";
import { Link } from "react-router";
import { ShieldQuestionMark, SquareArrowRightEnter } from "lucide-react";
import { SiteInfo } from "~/data/SiteInfo";

export function meta({}: Route.MetaArgs) {
  return [{ title: SiteInfo.siteName + " - Sign In" }];
}

export default function SignIn() {
  return (
    <>
      <div className="sectionTitle">
        <h1>Sign In</h1>
        Sign in to your CovenCalc account to load your saved cabal details.
        <hr />
      </div>
      <div className="midAlign">
        <form action="/TBD" method="POST" id="signInForm">
          <input
            type="email"
            id="email"
            name="user_email"
            required
            placeholder="Email"
          />
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="Password"
          />
          <div className="twinColumns">
            <div className="leftColumn">
              <Link to="" className="linkButton">
                <SquareArrowRightEnter />
                &nbsp;Submit
              </Link>
            </div>
            <div className="rightColumn">
              <Link to="" className="linkButton">
                <ShieldQuestionMark />
                &nbsp;Forgot Password
              </Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

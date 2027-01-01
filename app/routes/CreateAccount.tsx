// Name			    :	CreateAccount.tsx
// Date Created	:	21/12/2027
// Author			  :	Ceryl Lake
// Purpose:	   	: Component for the account creation page. Doens't actually make the account, that's done by
//                AccountManagement.ts.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// CreateAccount();		: Main componenet for the account creation page.

import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
}

export default function CreateAccount() {
  return (
    <>
      <div>
        <h1>Create Account</h1>
        Account sign-ups are currently closed!
        <hr />
        <div className="midAlign">
          <form action="/TBD" method="POST" id="signInForm">
            <input
              type="email"
              id="email"
              name="user_email"
              required
              placeholder="Email"
            />
            {/* will need to run a check against database to ensure email is unique */}
            <input
              type="password"
              id="password"
              name="password"
              required
              placeholder="Password"
            />
            <input
              type="password"
              id="confirmpassword"
              name="confirmpassword"
              required
              placeholder="Confirm Password"
            />
            {/* check passwords match and also hit the criteria set out */}
            <div className="twinColumns">
              <div className="leftColumn">
                <Link to="" className="linkButton">
                  &nbsp;Submit
                </Link>
              </div>
              <div className="rightColumn">
                <Link to="" className="linkButton">
                  &nbsp;Forgot Password
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

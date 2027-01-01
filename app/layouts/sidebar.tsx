// Name			    :	Sidebar.tsx
// Date Created	:	21/12/2027
// Author		  	:	Ceryl Lake
// Purpose:		  :	Sidebar featuring main navigation, log in/sign up, links to my socials, donate link, changelog etc.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// SidebarLayout();		Main component for sidebar.

import { Link, Outlet } from "react-router";
import { SiteInfo } from "~/data/SiteInfo";
import moonLogo from "../../src/bluemoon.png";
import githubIcon from "../../src/white - github.png";
import emailIcon from "../../src/white - email.png";
import kofiIcon from "../../src/white - kofi.png";

import {
  Calculator,
  NotebookPen,
  SquareArrowRightExit,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";

export default function SidebarLayout() {
  return (
    <>
      <div id="sidebar">
        <div id="headerTitle">
          <Link to="/">
            <img id="headerImage" src={moonLogo} />
          </Link>
          <h1 id="sidebarTitle">CovenCalc</h1>
        </div>
        <div id="signInButtons">
          {/* these buttons will change if user is signed in. */}
          <Link to="sign-in" className="linkButton">
            <UserRoundPlus />
            &nbsp;Sign In
          </Link>
          <Link to="sign-up" className="linkButton">
            <SquareArrowRightExit />
            &nbsp;Sign Up
          </Link>
        </div>
        <nav>
          <Link to="reference" className="linkButton">
            <NotebookPen /> Ritual Reference
          </Link>
          <Link to="calculator" className="linkButton">
            <Calculator /> Coven Calculator
          </Link>
          <Link to="" className="linkButton">
            <UsersRound /> Coven Details
          </Link>
        </nav>
        <div id="versionDetails">
          <div id="socialButtons">
            <a href="mailto:ceryllake@gmail.com">
              <img id="socialIcon" src={emailIcon} />
            </a>
            <a href="https://github.com/snoozyblue">
              <img id="socialIcon" src={githubIcon} />
            </a>
            <a href="https://ko-fi.com/snoozyblue">
              <img id="socialIcon" src={kofiIcon} />
            </a>
          </div>
          <p>Version {SiteInfo.version}. Created by Ceryl Lake.</p>
          <br />
          <Link to="changelog">View Changelog</Link> |{" "}
          <Link to="about">About CovenCalc</Link>
          <br />
        </div>
      </div>

      <div id="detail">
        <Outlet />
      </div>
    </>
  );
}

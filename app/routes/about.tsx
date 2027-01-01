// Name:			    About.tsx
// Date Created:	15/12/2026
// Author:			  Ceryl Lake
// Purpose:			  Component for the "About CovenCalc" button on the sidebar footer, describes intention and purpose behind app..
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// About();		Displays the About page and contents in the main details pane.

import { SiteInfo } from "~/data/SiteInfo";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: SiteInfo.siteName + " - About" }];
}

export default function About() {
  return (
    <>
      <div id="mainContent">
        <header>
          <h1>About CovenCalc</h1>
          <h3>Current Version {SiteInfo("version")}</h3>
          <hr />
        </header>
        <h4>
          A tool for players of Profound Decision's Empire to calculate ritual
          magnitudes and coven outputs.
        </h4>
        CovenCalc was thought up years ago whilst trying once again to crunch
        the silly maths involved when pretending to be a wizard in a field. The
        actual of the creation of the thing is intended as a learning exercise
        for myself to get to grips with some aspects of modern dynamic web
        programming after a spell away from the field.
        <br />
        <i>
          This site was made entirely by one exceedingly tired trans girl and
          features absolutely no AI in any element of its production whatsoever.
        </i>
      </div>
    </>
  );
}

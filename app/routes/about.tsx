import SiteInfo from "../SiteInfo";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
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
        the silly maths involved when pretending to be a wizard in a field.
        <br />
        This site was made entirely by one exceedingly tired trans girl and
        features absolutely no AI in any element of its production whatsoever.
      </div>
    </>
  );
}

import SiteInfo from "../SiteInfo";

export default function Changelog() {
  return (
    <>
      <div id="changelogContent">
        <h1> CovenCalc Changelog</h1>
        <h3>Current Version {SiteInfo("version")}</h3>
        <hr />
        <h4>17/12/2026 - Version 1.0</h4>
        <p>Updates:</p>
        <ul>
          <li />
          Added sidebar, configured how it looks, set up links to socials.
          <li />
          Configured routes for About and Changelog pages.
          <li />
          Added buttons for user account management (they don't work yet!)
        </ul>
      </div>
    </>
  );
}

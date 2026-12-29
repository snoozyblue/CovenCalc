import SiteInfo from "../SiteInfo";

export default function Changelog() {
  return (
    <>
      <div id="mainContent">
        <header>
          <h1>CovenCalc Changelog</h1>
          <h3>Current Version {SiteInfo("version")}</h3>
          <hr />
        </header>
        <div id="changelog">
          <section id="29/12/2026">
            <h4>29/12/2026 - Version 0.0.5 Pre-Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>
                Created list of every ritual using TS Interfaces. Wrote a few
                lookup functions for searching the array of rituals later.
              </li>
            </ul>
            <hr />
          </section>
          <section id="28/12/2026">
            <h4>28/12/2026 - Version 0.0.4 Pre-Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>Uploaded project to hosting site to use with parent URL.</li>
              <li>
                Deleted relational database hosting for now (it costs a TON!)
                and will bring this back once user accounts are set up.
              </li>
            </ul>
            <hr />
          </section>
          <section id="22/12/2026">
            <h4>22/12/2026 - Version 0.0.3 Pre-Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>Added icons to menu buttons with lucide-react.</li>
              <li>Fixed alignment issues that this then immediatly created.</li>
            </ul>
            <hr />
          </section>
          ;
          <section id="21/12/2026">
            <h4>21/12/2026 - Version 0.0.2 Pre-Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>
                Added sidebar, configured how it looks, set up links to socials.
              </li>
              <li>Created Changelog page, added versioning system.</li>
              <li>
                Configured routing for following pages: About, Changelog Sign
                In, Sign Up, Reference, Calculator.
              </li>
              <li>
                Added buttons for user account management (they don't work yet!)
              </li>
              <li> Swapped from buttons to stylised Link elements.</li>
            </ul>
            <hr />
          </section>
          <section id="17/12/2026">
            <h4>17/12/2026 - Version 0.0.1 Pre-Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>Created app in React Router.</li>
              <li>
                Configured relational databases for Rituals, Personal Items,
                Coven Items, Potions.
              </li>
            </ul>
            <hr />
          </section>
        </div>
      </div>
    </>
  );
}

/* 
  Blank entry template
  
  <section id="DATE HERE">
  <h4>XX/XX/XXXX - Version 1.?</h4>
  <p>Updates:</p>
  <ul>
    <li>List items here.</li>
  </ul>
  <hr />
</section>; 
*/

// Name		    	:	changelog.tsx
// Date Created	:	21/12/2027
// Author	  		:	Ceryl Lake
// Purpose:		  :	A page to display all changes and update notes. Also serves as a mark of progress!
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// Changelog();		    Main container for this page's content.

import { SiteInfo } from "~/data/SiteInfo";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: SiteInfo.siteName }];
}

export default function Changelog() {
  return (
    <>
      <div id="mainContent">
        <header>
          <h1>CovenCalc Changelog</h1>
          <h3>Current Version {SiteInfo.version}</h3>
          <hr />
        </header>
        <div id="changelog">
          <section id="01/01/2027">
            <h4>01/01/2027 - Version 0.0.7 Pre Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>
                <b>Happy New Year!</b>
              </li>
              <li>
                Chopped up filteredRituals a bit into different files. The
                components for displaying search results and single rituals are
                now in their own individual files; hopefully helps with
                modularity a bit.
              </li>
              <li>
                Also added a ton of comments to every file, a header to
                ascertain function and five and general overview of all function
                purposes, and left a few placeholder comments to describe
                planned features.
              </li>
              <li>
                Tided up SiteInfo to be more streamlined. Moved enums,
                interfaces, and anything being used in a global-reference sense
                into there.
              </li>
              <li>
                Added placeholders for several features to come, including
                creation/editing/deletion for user profiles and covens.
              </li>
              <li>
                Started work on putting forms in on the Sign in/sign up pages.
              </li>
            </ul>
            <hr />
          </section>
          ;
          <section id="30/12/2026">
            <h4>30/12/2026 - Version 0.0.6 Pre Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>Added IDs to ritual database.</li>
              <li>
                Added function to display search results in table- not tested
                yet! So likely not fully working.
              </li>
              <li>
                Added function to display details of a single ritual in html
                using single-ritual lookup.
              </li>
              <li>
                Tweaked CSS on Ritual Reference page to center buttons properly.
              </li>
            </ul>
            <hr />
          </section>
          ;
          <section id="29/12/2026">
            <h4>29/12/2026 - Version 0.0.5 Pre-Alpha</h4>
            <p>Updates:</p>
            <ul>
              <li>Created list of every ritual using TS Interfaces. </li>
              <li>
                Wrote a few lookup functions for searching the array of rituals
                later.
              </li>
              <li>
                Wrote a function to lookup a specific ritual for detailed
                display later.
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

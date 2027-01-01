// Name			    :	RitualReference.tsx
// Date Created	:	15/12/2027
// Author		    :	Ceryl Lake
// Purpose:		  :	A page to browse all rituals in the database. Can be filtered by row header criteria.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// FunctionName();		Desc as to what this does.

import { Link } from "react-router";
import type { Route } from "./+types/home";
import { RuneIcon } from "~/data/SiteUtilities";
import { Scroll } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
}

export default function RitualReference() {
  return (
    <>
      <div className="sectionTitle">
        <h1>Ritual Reference</h1>
        Browse all rituals by realm.
        <hr />
      </div>

      <div className="midAlign">
        <Link to="" className="linkButton">
          <Scroll /> &nbsp;All Rituals
        </Link>
      </div>

      <div className="twinColumns">
        <div className="leftColumn">
          <Link to="" className="linkButton">
            <RuneIcon realm="spring" size="runesmall" />
            Spring Rituals
          </Link>
          <Link to="" className="linkButton">
            <RuneIcon realm="autumn" size="runesmall" />
            Autumn Rituals
          </Link>
          <Link to="" className="linkButton">
            <RuneIcon realm="day" size="runesmall" />
            Day Rituals
          </Link>
        </div>
        <div className="rightColumn">
          <Link to="" className="linkButton">
            <RuneIcon realm="summer" size="runesmall" />
            Summer Rituals
          </Link>
          <Link to="" className="linkButton">
            <RuneIcon realm="winter" size="runesmall" />
            Winter Rituals
          </Link>
          <Link to="" className="linkButton">
            <RuneIcon realm="night" size="runesmall" />
            Night Rituals
          </Link>
        </div>
      </div>
      <div className="twinColumns">
        <div className="leftColumn"></div>
        <div className="rightColumn"></div>
      </div>
    </>
  );
}

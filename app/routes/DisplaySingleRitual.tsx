// Name         :	DisplaySingleRitual.tsx
// Date Created :	01/01/2027
// Author       :	Ceryl Lake
// Purpose      :	Takes the data for a single specified ritual and displays it in HTML as a React TSX component.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// DisplaySingleRitual();		Displays all the details for a single specified ritual. Takes a single ritual ID
//                          and returns the rest of the details.

import { type Ritual } from "~/data/ritualDatabase";
import { SingleRitualLookup } from "~/data/ritualDatabase";
import { BookOpenText, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

interface DisplaySingleRitual {
  ritualID: string;
}

// Displays all the details for a single specified ritual.
// Takes a single ritual ID and returns the rest of the details.
export function DisplaySingleRitual({ ritualID }: DisplaySingleRitual) {
  let displayRitual: Ritual = SingleRitualLookup(ritualID);

  return (
    <>
      {/* this is to be formatted properly. likely thinking a grid nightmare to do so. */}
      <div className="singleRitual">
        <h2>{displayRitual.name}</h2>
        <p>{displayRitual.summary}</p>
        <hr />
        <h4>{displayRitual.magnitude}</h4>
        <p>{displayRitual.lore}</p>
        <p>{displayRitual.realm}</p>
        <a href={displayRitual.url} className="linkButton">
          <BookOpenText />
          &nbsp;Wiki Link
        </a>
        <Link to="" className="linkButton">
          {/* this back button will go back to previous page, which could be a number of different pages. may need to fuck around with State to do this. */}
          <ArrowLeft />
          &nbsp;Back
        </Link>
      </div>
    </>
  );
}

// Name          :	DisplaySearchResults.tsx
// Date Created  :	01/01/2027
// Author        :	Ceryl Lake
// Purpose       :  HTML to display single ritual details in Details panel, and supporting functions to provide data
//                  for this.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// CreateResultsTable();    Calls the search function and takes the returned array of matching rituals, then maps
//                          them into HTML table format.
// FilteredResults();		    Takes the results provided by CreateResultsTable() and displays them in HTML with a header
//                          bar.

import type { Route } from "./+types/home";
import { Link } from "react-router";
import { type Ritual, MultipleRitualLookup } from "~/data/ritualDatabase";

export function meta({}: Route.MetaArgs) {
  return [{ title: "CovenCalc" }];
}

interface CreateResultsTable {
  data: Ritual[];
  lookupValue: any;
}

// A function to create a table and populate it with the relevant data
export function CreateResultsTable({ data, lookupValue }: CreateResultsTable) {
  // First, get a list of rituals to put into the data.
  let tableData = MultipleRitualLookup(lookupValue);

  if (tableData === undefined) {
    // do stuff (here for error)
  } else {
    // Then, map that data onto table cells.
    tableData
      .map((value) => {
        return (
          <>
            <tr>
              <td>
                <Link to="" className="linkButton">
                  {/* link to displaying single ritual with id of ritual provided. */}
                  Details
                </Link>
              </td>
              <td>${value.name}</td>
              <td>${value.summary}</td>
              <td>${value.magnitude}</td>
              <td>${value.realm}</td>
              <td>${value.lore}</td>
              <td>
                <a href="${value.url}"> Wiki Link </a>
              </td>
            </tr>
          </>
        );
      })
      .join("");

    // const tableBody = document.querySelector("#tableBody");
    // if (tableBody === null) {
    //   // do things, fixes error
    // } else {
    //   tableBody.innerHTML = tableData;
    // } STILL NEEDS FIXING!
  }
}

// Displays search results that have been filtered in a table.
export function FilteredRituals() {
  return (
    <>
      <table>
        <thead className="thead-dark">
          <tr>
            {/* Don't need to include ID here as it's only for internal use and doesn't reflect any actual game details. */}
            <th scope="col">Details</th>
            <th scope="col">Name</th>
            <th scope="col">Summary</th>
            <th scope="col">Magnitude</th>
            <th scope="col">Realm</th>
            <th scope="col">Lore</th>
            <th scope="col">Link</th>
          </tr>
        </thead>
        <tbody id="tableBody"></tbody>
      </table>
    </>
  );
}

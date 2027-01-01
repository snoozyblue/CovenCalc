// Name			    :	home.tsx
// Date Created	:	15/12/2027
// Author			  :	Ceryl Lake
// Purpose:	    :	landing page for initial navigation to the site.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// Home();		    : Main homepage component.

import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CovenCalc" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <div>
        <h1>Welcome to CovenCalc!</h1>
        This is very much a work in progress.
        <hr />
      </div>
    </>
  );
}

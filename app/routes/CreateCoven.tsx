// Name			:	CreateCoven.tsx
// Date Created	:	01/01/2027
// Author		:	Ceryl Lake
// Purpose:		:	Componenet for displaying the page for creating a new coven.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// CreateCoven();       Main container for page details and HTML.

import type { Route } from "../routes/+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: SiteInfo.siteName }];
}

export default function CreateCoven() {
  return (
    <>
      <div>
        <h1>This is the Create Coven screen.</h1>
        This is very much a work in progress.
        <hr />
      </div>
    </>
  );
}

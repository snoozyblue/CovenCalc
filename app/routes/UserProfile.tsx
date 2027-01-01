// Name			:	UserProfile.tsx
// Date Created	:	01/01/2027
// Author		:	Ceryl Lake
// Purpose:		:	Page containing all current user's details. They can edit profile details or delete the account.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// UserProfile()       Displays the details for the current profile.

import type { Route } from "../routes/+types/home";
import { SiteInfo } from "~/data/SiteInfo";

export function meta({}: Route.MetaArgs) {
  return [{ title: SiteInfo.siteName + " - Profile" }];
}

export default function UserProfile() {
  return null;
}

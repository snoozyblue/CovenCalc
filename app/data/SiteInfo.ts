// Name			    :	SiteInfo.tsx
// Date Created	:	21/12/2026
// Author		  	:	Ceryl Lake
// Purpose:	  	:	A place to update any info once that needs to be displayed or used in multiple places. Now you might
//                think that that seems an awful lot like using global variables but! these are reference only =) So I
//                guess they're more like consts.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// SiteInfo();	  	        Holds info that any part of the site could theoretically need as reference.
// enum realms              The different realms a ritual can be part of.
// enum loreTypes           The different kinds of lore type a ritual can be from.
// enum nations             A list of all ten nations. Used in Coven details.
// interface Coven{}        Template for the information every coven should contain.
// interface Ritual{}       Template for the information a Ritual contains.
// interface Cabalist{}     Template for the information each cabalist should contain.

export const SiteInfo: any = {
  siteName: "CovenCalc", // Name of site, change for all site titles
  version: "0.0.7 Pre-Alpha", // Current version of the app.
  lastUpdate: "01/01/2027", // Date the last update was pushed.
  dateCreated: "15/12/2026", // Date this project was officially started, according to file explorer anyhow
  dateReleased: "Not yet!", // Date the first build was made public.
};

// There's only six realms, trying out enums as a way of enforcing this.
export enum realms {
  Spring = "Spring",
  Summer = "Summer",
  Autumn = "Autumn",
  Winter = "Winter",
  Day = "Day",
  Night = "Night",
}

// List of lore types, may be more to come.
export enum loreTypes {
  Imperial = "Imperial",
  Urizen = "Urizen",
}

export enum nations {
  Dawn = "Dawn",
  Highguard = "Highguard",
  ImperialOrcs = "Imperial Orcs",
  Navaar = "Navaar",
  BrassCoast = "The Brass Coast",
  TheLeague = "The League",
  TheMarches = "The Marches",
  Urizen = "Urizen",
  Varushka = "Varushka",
  Wintermark = "Wintermark",
}

// Sets the template of what a coven should contain.
export interface Coven {
  id: string; // ID of coven, internal use only.
  name: string; // Name of coven.
  description?: string; // Summary blurb of group.
  covenRealms: realms; // Realms that this coven is associated with.
  nation: nations; // The nation the coven is part of.
}

// Sets the template of what a Ritual should contain.
export interface Ritual {
  id: string; // ID of ritual, internal use only. Saves having to match exact spelling in ritual names.
  name: string; // Name of ritual.
  summary: string; // Summary blurb that give brief overview of effect.
  magnitude: number; // Baseline magnitude for casting.
  realm: realms; // Associated realm(s).
  lore?: loreTypes; // Whether ritual is imperial or urizen. Think there will be other lores (rituals from eternals,
  // rituals under emnity etc) so will leave space for this.
  url: string; // Link to the PD wiki with full info.
}

export interface Cabalist {
  name: string; // Cabalist name.
  nation: nations; // The nation a cabalist is from. By default this will be the same as the coven.
  realm: realmRanks; // The realms a player has ranks in. DO this as an object with 6 sub-variables.
  PID?: number; // Player ID number, entirely optional but some users may want to store a record of this.
  masteries: string; // Rituals that this player has mastered, referenced by internal ID number.
}

// I could have used an indexed array of six numbers, but I want to be able to refer to each of these seperatly with
// something like cabalist.realmranks.day for readability.
class realmRanks {
  day: number;
  night: number;
  spring: number;
  summer: number;
  autumn: number;
  winter: number;

  constructor() {
    this.day = 0;
    this.night = 0;
    this.spring = 0;
    this.summer = 0;
    this.autumn = 0;
    this.winter = 0;
  }
}

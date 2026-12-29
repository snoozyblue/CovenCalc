// Title        : ritualDatabase.tsx
// Author       : Ceryl Lake
// Date Created : 29/12/2026
// Purpose      : All ritual data for the calculator to work. Originally this was done in MySQL but I'm hardcoding
//                it here just for the sake of getting it working to start. (plus, hosting fees for RDS on Amazon add
//                up crazy fast!)

// TO DO: Some kind of search filter, ie looks up rituals from "day" that are "mag 4".
// likely collate an array of the first and then re-filter through the second.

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

// Sets the template of what a Ritual should contain.
export interface Ritual {
  //id: number; // ID of ritual, internal use only. Saves having to match exact spelling in ritual names.
  name: string; // Name of ritual
  summary: string; // Summary blurb that give brief overview of effect.
  magnitude: number; // Baseline magnitude for casting.
  realm: realms; // Associated realm.
  lore?: loreTypes; // Whether ritual is imperial or urizen. Think there will be other lores (rituals from eternals, rituals under emnity etc) so will leave space for this.
  url: string; // Link to the PD wiki with full info.
}

// Searches for a specific ritual and then returns all the details of it.
export function SingleRitualLookup(value: number | string) {
  // value could be the ID number of the ritual or the name itself.
  let result; //This should return a ritual but might return Undefined if the search doesn't find anything, so not specifying type.
  switch (typeof value) {
    // will implement when all rituals have an ID number!
    // case "number":
    //     result = allRituals.find(({ id }) => id === value);
    // if (result === undefined) {
    //   throw new Error("No matching ritual found by that ID number.");
    //   return undefined;
    // } else {
    //   return result;
    // }
    case "string":
      result = allRituals.find(({ name }) => name === value);
      if (result === undefined) {
        throw new Error("No matching ritual found by that name.");
      }
      return result;
    default:
      throw new Error("Invalid search parameters provided.");
      return undefined;
  }
}

// Returs an array of rituals when looking up by a criteria such as realm.
export function MultipleRitualLookup(value: realms | loreTypes | string) {
  let result: Ritual[] = []; // Set up a blank array to be returned.

  switch (typeof value as string) {
    case "realms":
      // If the provided lookup value was a realm:
      allRituals.forEach((element) => {
        if (element.realm === value) result.push(element); // add to the array that will be passed back
      });
      return result;
    case "loreTypes":
      // If the provided lookup value was a type of lore:
      allRituals.forEach((element) => {
        // Scan thru the whole list of rituals
        if (element.lore === value)
          // If the lore of the current ritual matches that of the provided value, then
          result.push(element); // add to the array that will be passed back
      });
      return result; // Return the array of all matching rituals.
    default:
      break;
  }
}

// Returns full list of rituals for browsing. Probably be used in the reference section.
export function ReturnAllRituals() {
  return allRituals;
}

// Full list of all rituals.
const allRituals: Ritual[] = [
  {
    name: "Blessing of New Spring",
    summary:
      "Increase wealth gained from a farm for three seasons and serves as a foundation for other farm rituals.",
    magnitude: 2,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Blessing_of_New_Spring",
  },
  {
    name: "Blood of the Hydra",
    summary: "Repairs ruined limbs.",
    magnitude: 2,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Blood_of_the_Hydra",
  },
  {
    name: "Hands of Sacred Life",
    summary: "Heal lost hits.",
    magnitude: 2,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hands_of_Sacred_Life",
  },
  {
    name: "Turns the Circle",
    summary: "Rots a body.",
    magnitude: 4,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Turns_the_Circle",
  },
  {
    name: "Fan the Flame of New Life",
    summary: "Makes a couple fertile.",
    magnitude: 6,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fan_the_Flame_of_New_Life",
  },
  {
    name: "Hearthfire Circle",
    summary: "Provides powerful healing to a patient.",
    magnitude: 7,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hearthfire_Circle",
  },
  {
    name: "Call Down Lightning's Wrath",
    summary:
      "Lets a battle mage call STRIKEDOWN with a staff by casting an offensive spell.",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Call_Down_Lightning%27s_Wrath",
  },
  {
    name: "Chance Blossoms, Chaos Thrives",
    summary: "Enchants a herb garden with a burst of chaotic life.",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chance_Blossoms,_Chaos_Thrives",
  },
  {
    name: "Chirurgeon's Healing Touch",
    summary: "Target gains two stay with me uses each day for a season.",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chirurgeon%27s_Healing_Touch",
  },
  {
    name: "Churning Cauldron of Bravash",
    summary: "Creates new herbs from existing herbs.",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Churning_Cauldron_of_Bravash",
  },
  {
    name: "Merciless Wrath of the Reaver",
    summary:
      "Adds three ranks to a military unit that takes a raiding action during the next season.",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Merciless_Wrath_of_the_Reaver",
  },
  {
    name: "Viridian's Wildfire Emberstrike",
    summary:
      "Lets a battlemage call CLEAVE with a staff by casting an offensive spell.",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Viridian%27s_Wildfire_Emberstrike",
  },
  {
    name: "Fountain of Life",
    summary:
      "Target can cast heal, purify and restore limb as if they knew them for a season.",
    magnitude: 10,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fountain_of_Life",
  },
  {
    name: "Rampant Growth",
    summary: "Grants additional money and herbs to the production of a forest.",
    magnitude: 10,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rampant_Growth",
  },
  {
    name: "Touch of Vile Humours",
    summary:
      "Grants the ability to call VENOM with any weapon or implement once per day.",
    magnitude: 11,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Touch_of_Vile_Humours",
  },
  {
    name: "Blood and Salt",
    summary: "Grants five extra ranks to a fleet taking a raiding action.",
    magnitude: 12,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Blood_and_Salt",
  },
  {
    name: "Madyn's Gift",
    summary: "Creates new doses of realmsroot",
    magnitude: 12,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Madyn%27s_Gift",
  },
  {
    name: "Unending Cascade of Blood's Fire",
    summary: "Grants a magician the ability to repeatedly use magical venom.",
    magnitude: 14,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unending_Cascade_of_Blood%27s_Fire",
  },
  {
    name: "Vitality of Rushing Water",
    summary: "Reduces the effectiveness of venom for a season.",
    magnitude: 14,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Vitality_of_Rushing_Water",
  },
  {
    name: "Skin of Bark, Blood of Amber",
    summary: "Target gains three ranks of endurance for a season.",
    magnitude: 15,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Skin_of_Bark,_Blood_of_Amber",
  },
  {
    name: "Anathemic Call of Bug and Briar",
    summary:
      "Curses a target and halves the production of their farm, forest or garden resource for a year.",
    magnitude: 16,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Anathemic_Call_of_Bug_and_Briar",
  },
  {
    name: "Irrepressible Monkey Spirit",
    summary:
      "Target gains two unstoppable or relentless uses each day for a season.",
    magnitude: 17,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Irrepressible_Monkey_Spirit",
  },
  {
    name: "Hands of the Healer",
    summary: "Target casts heal faster for a season.",
    magnitude: 19,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hands_of_the_Healer",
  },
  {
    name: "Fire in the Blood",
    summary:
      "Grants 1 rank of Spring lore, and additional prowess with venomous rituals for a season, at the cost of lasting venom.",
    magnitude: 20,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fire_in_the_Blood",
  },
  {
    name: "Forest Remains",
    summary:
      "Grants two uses of SHATTER each day with a great weapon, for a season.",
    magnitude: 22,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Forest_Remains",
  },
  {
    name: "Curse of Gangrenous Flesh",
    summary: "A year-long curse of venom.",
    magnitude: 40,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Curse_of_Gangrenous_Flesh",
  },
  {
    name: "Dance of Navarr and Thorn",
    summary: "Extends or repairs trods.",
    magnitude: 40,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Dance_of_Navarr_and_Thorn",
  },
  {
    name: "Foam and Spittle of the Furious Sea",
    summary:
      "Curses a coastal territory with terrible storms that harm navies and fleets.",
    magnitude: 40,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Foam_and_Spittle_of_the_Furious_Sea",
  },
  {
    name: "Regrow the Land's Heart",
    summary: "Replenishes a territory damaged by war or disaster",
    magnitude: 40,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Regrow_the_Land%27s_Heart",
  },
  {
    name: "Thunderous Deluge",
    summary:
      "Curses a territory with catastrophic storms that harm businesses and farms.",
    magnitude: 46,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Thunderous_Deluge",
  },
  {
    name: "Fetid Breath of Teeming Plague",
    summary: "Allows the use of an area-of-effect venom call.",
    magnitude: 50,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fetid_Breath_of_Teeming_Plague",
  },
  {
    name: "Rising Roots that Rend Stone",
    summary: "Breaches a fortification on the battlefield.",
    magnitude: 50,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rising_Roots_that_Rend_Stone",
  },
  {
    name: "Rivers of Life",
    summary:
      "Curses a territory halving casualties suffered by campaign armies, navies, and garrisons.",
    magnitude: 50,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rivers_of_Life",
  },
  {
    name: "Rivers Run Red",
    summary:
      "Curses a territory doubling casualties suffered by campaign armies, navies, and garrisons.",
    magnitude: 50,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rivers_Run_Red",
  },
  {
    name: "Mountain Remembers Its Youth",
    summary: "Curses a territory with tremors and clouds of poisonous gasses.",
    magnitude: 60,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mountain_Remembers_Its_Youth",
  },
  {
    name: "Forge the Wooden Fastness",
    summary:
      "Conjures magical wards to defend a region with the forest quality.",
    magnitude: 80,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Forge_the_Wooden_Fastness",
  },
  {
    name: "Thunderous Tread of the Trees",
    summary:
      "Curses a territory, causing vegetation to become hostile and animate",
    magnitude: 120,
    realm: realms.Spring,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Thunderous_Tread_of_the_Trees",
  },
  {
    name: "Hallow of the Green World",
    summary: "Enchants the Empire with power drawn from the Spring realm.",
    magnitude: 210,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hallow_of_the_Green_World",
  },
  {
    name: "Good Green Oak",
    summary: "Grants one rank of endurance for a season",
    magnitude: 6,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Good_Green_Oak",
  },
  {
    name: "Wellspring of the High Peak",
    summary:
      "Trades measures of ambergelt with an eternal to produce Spring vis",
    magnitude: 6,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wellspring_of_the_High_Peak",
  },
  {
    name: "A Goblet of Stars",
    summary:
      "Enchants a physick with the ability to use any healing herb as if it were Urizen vervain",
    magnitude: 8,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/A_Goblet_of_Stars",
  },
  {
    name: "Blood-dimmed Tide",
    summary:
      "With Siakha's aid, adds five ranks to a military unit that takes a raiding action during the next season.",
    magnitude: 10,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Blood-dimmed_Tide",
  },
  {
    name: "Fountain's Bounty",
    summary:
      "Enchants a mana site to produce additional herbs, forest materials, and money",
    magnitude: 12,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fountain%27s_Bounty",
  },
  {
    name: "Woven Strands of Life",
    summary:
      "Transforms a mana site into a herb garden for a season that receives additional production",
    magnitude: 14,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Woven_Strands_of_Life",
  },
  {
    name: "Rhythm of the Tempest",
    summary:
      "With Siakha's aid, grants a battle mage the ability to repeatedly repel their foes with a staff",
    magnitude: 16,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rhythm_of_the_Tempest",
  },
  {
    name: "Shark's Rampage",
    summary: "With Siakha's aid, fills the target with bloodthirsty prowess",
    magnitude: 24,
    realm: realms.Spring,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Shark%27s_Rampage",
  },
  {
    name: "Freedom of the Soul",
    summary: "Creates an aura on a character that greatly heightens emotions.",
    magnitude: 2,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Freedom_of_the_Soul",
  },
  {
    name: "Missive for Sadogua",
    summary: "Sends a message to the eternal Sadogua.",
    magnitude: 2,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Missive_for_Sadogua",
  },
  {
    name: "Cast Off The Chain of Memory",
    summary: "Excises memory via voluntary amnesia.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Cast_Off_The_Chain_of_Memory",
  },
  {
    name: "Incantation's Mystic Mask",
    summary: "Obfuscate the next ritual cast by this coven.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Incantation%27s_Mystic_Mask",
  },
  {
    name: "Masque of the Blinded Weaver",
    summary: "Obscures bonds between items or characters.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Masque_of_the_Blinded_Weaver",
  },
  {
    name: "Secrets for the Shadow Courier",
    summary: "Creates a year duration Ornate Pouch for a character.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Secrets_for_the_Shadow_Courier",
  },
  {
    name: "Secrets of Skilful Artifice",
    summary: "Grants ability to craft a single item.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Secrets_of_Skilful_Artifice",
  },
  {
    name: "Secrets of the Empty Heart",
    summary: "Gives the ability to die rather than reveal a secret.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Secrets_of_the_Empty_Heart",
  },
  {
    name: "Signs and Portents",
    summary: "Provides a coven with visions of important events.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Signs_and_Portents",
  },
  {
    name: "Thief's Arcane Gambit",
    summary: "Steals an enchantment.",
    magnitude: 4,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Thief%27s_Arcane_Gambit",
  },
  {
    name: "Cuckoo's Egg",
    summary:
      "Allows a willing target to pass through the Sentinel Gate as if they were an Imperial citizen, once within ten minutes.",
    magnitude: 6,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Cuckoo%27s_Egg",
  },
  {
    name: "Eight-spoked Wheel",
    summary:
      "Transforms three ingots or measures of materials along an alchemical path.",
    magnitude: 6,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Eight-spoked_Wheel",
  },
  {
    name: "Riddle Hides the Reward",
    summary:
      "Curses an item or character making it difficult to sever magical bonds connected to them.",
    magnitude: 6,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Riddle_Hides_the_Reward",
  },
  {
    name: "Shroud of Mist and Shadow",
    summary:
      "Grants a concealing bonus to a military unit that takes a raiding action.",
    magnitude: 6,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Shroud_of_Mist_and_Shadow",
  },
  {
    name: "Verdant Bounty of the Twilight Bayou",
    summary:
      "Adds five measures to the production of a forest over the next season.",
    magnitude: 6,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Verdant_Bounty_of_the_Twilight_Bayou",
  },
  {
    name: "Embrace the Living Flame",
    summary: "Grants an additional hero point for a season.",
    magnitude: 7,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Embrace_the_Living_Flame",
  },
  {
    name: "Chamber of Delights",
    summary: "Creates an aura in an area that encourages relaxation.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chamber_of_Delights",
  },
  {
    name: "Drawing the Penumbral Veil",
    summary: "Shrouds a territory from scrying.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Drawing_the_Penumbral_Veil",
  },
  {
    name: "Retrograde Wheel",
    summary:
      "Transforms three ingots or measures of materials the other way along an alchemical path.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Retrograde_Wheel",
  },
  {
    name: "Ride the Noble Steed",
    summary:
      "Grants two people a vivid dream of riding a horse next time they sleep.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ride_the_Noble_Steed",
  },
  {
    name: "Shadowed Glass of Sung",
    summary:
      "Divines mysterious, secretive, or enigmatic information about the immediate area.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Shadowed_Glass_of_Sung",
  },
  {
    name: "Silver Tongue of Virtue",
    summary:
      "Enhances a congregation for the next season granting additional 3 liao and 6 votes in the synod.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Silver_Tongue_of_Virtue",
  },
  {
    name: "Twilight Masquerade",
    summary: "Creates a magical disguise that changes lineage.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Twilight_Masquerade",
  },
  {
    name: "Whispering Shadow Courtiers",
    summary: "Enables limited communication with the Whisper Gallery.",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Whispering_Shadow_Courtiers",
  },
  {
    name: "Gardener's Wheel",
    summary:
      "Transforms up to five drams of the same herb along a specific path.",
    magnitude: 10,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gardener%27s_Wheel",
  },
  {
    name: "Muffled Oar",
    summary: "Grants five extra ranks to a fleet taking a scouting action.",
    magnitude: 10,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Muffled_Oar",
  },
  {
    name: "Secrets of the Soul's Desire",
    summary: "Reveals information about a past-life vision",
    magnitude: 10,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Secrets_of_the_Soul%27s_Desire",
  },
  {
    name: "Tithe of Bats",
    summary:
      "Exchanges measures of iridescent gloaming and dragonbone for Night vis.",
    magnitude: 10,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Tithe_of_Bats",
  },
  {
    name: "Unfettered Anarchy",
    summary: "Curses a character with uncontrollable emotions.",
    magnitude: 10,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unfettered_Anarchy",
  },
  {
    name: "Infant Starts with a Blank Slate",
    summary: "Causes a willing character to forget all their mastered rituals.",
    magnitude: 12,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Infant_Starts_with_a_Blank_Slate",
  },
  {
    name: "Dreams in the Witch House",
    summary:
      "Provides divinatory visions about important events taking place in a territory.",
    magnitude: 14,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Dreams_in_the_Witch_House",
  },
  {
    name: "Clear Counsel of the Everflowing River",
    summary:
      "Prompts Sung to deliver response to a question, which must have been asked on a previous day of the same event",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Clear_Counsel_of_the_Everflowing_River",
  },
  {
    name: "Conclave of Trees and Shadow",
    summary: "Transforms a forest into a powerful military unit for a season.",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Conclave_of_Trees_and_Shadow",
  },
  {
    name: "Herthfire's Hospitality",
    summary:
      "Creates an aura in an area that encourages merriment and boasting.",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Herthfire%27s_Hospitality",
  },
  {
    name: "Rule of Risk and Reward",
    summary:
      "Grants 2 additional ranks of lore for performing arcane projections",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rule_of_Risk_and_Reward",
  },
  {
    name: "Sift the Dreamscape's Sands",
    summary:
      "Grants 1 additional rank of any lore overnight, which can be changed each morning for a season.",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sift_the_Dreamscape%27s_Sands",
  },
  {
    name: "Vale of Shadows",
    summary: "Conceals a resource from invaders.",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Vale_of_Shadows",
  },
  {
    name: "Still Waters, Running Deep",
    summary: "Grants 3 additional hero points for a season.",
    magnitude: 29,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Still_Waters,_Running_Deep",
  },
  {
    name: "Align the Celestial Net",
    summary: "Realign regio for the next ritual cast at it.",
    magnitude: 30,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Align_the_Celestial_Net",
  },
  {
    name: "Emulsion of Lye and Lightning",
    summary:
      "Transforms ilium, tempest jade, and beggar's lye into a powerful cleaning substance.",
    magnitude: 60,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Emulsion_of_Lye_and_Lightning",
  },
  {
    name: "Transmogrification of the Soul's Echo",
    summary:
      "Permanently change the personality of a willing character, and remove some curses.",
    magnitude: 60,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Transmogrification_of_the_Soul%27s_Echo",
  },
  {
    name: "Amalgamation of Silver and Gold",
    summary:
      "Transforms ilium, weltsilver, and ambergelt into a powerful curative substance.",
    magnitude: 70,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Amalgamation_of_Silver_and_Gold",
  },
  {
    name: "Dripping Echoes of the Fen",
    summary:
      "Conjures magical mists to defend a region with the marsh quality.",
    magnitude: 80,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Dripping_Echoes_of_the_Fen",
  },
  {
    name: "Shadows Hide the Passing Spear",
    summary:
      "Enchants an army with the ability to pass cautiously through vallorn controlled areas.",
    magnitude: 80,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Shadows_Hide_the_Passing_Spear",
  },
  {
    name: "Distil the Serpent's Stone",
    summary: "Creates a unique consumable alchemical item.",
    magnitude: 100,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Distil_the_Serpent%27s_Stone",
  },
  {
    name: "Wondrous Forests of the Night",
    summary: "Enchants the Empire with power drawn from the Night realm.",
    magnitude: 210,
    realm: realms.Night,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wondrous_Forests_of_the_Night",
  },
  {
    name: "The Stargazer's Astrolabe",
    summary: "Grants a magician the ability to repeatedly use detect magic",
    magnitude: 8,
    realm: realms.Night,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/The_Stargazer%27s_Astrolabe",
  },
  {
    name: "The Certainty of Doubt",
    summary:
      "Curses a character so that any congregation they control provides half as much liao and votes for a year",
    magnitude: 16,
    realm: realms.Night,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/The_Certainty_of_Doubt",
  },
  {
    name: "Hero's Journey",
    summary:
      "Enchants a character with the hero skill with two additional hero points and grants them a vision",
    magnitude: 20,
    realm: realms.Night,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hero%27s_Journey",
  },
  {
    name: "Mirror of Perfection",
    summary: "Upgrade a mana site with ilium",
    magnitude: 30,
    realm: realms.Night,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mirror_of_Perfection",
  },
  {
    name: "Flame and the Flood",
    summary: "Upgrade a forest with ilium",
    magnitude: 30,
    realm: realms.Night,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Flame_and_the_Flood",
  },
  {
    name: "An Echo of Songs",
    summary: "Upgrade a mine with ilium",
    magnitude: 30,
    realm: realms.Night,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/An_Echo_of_Songs",
  },
  {
    name: "Renewed Strength of the New Day",
    summary: "Removes weakness condition.",
    magnitude: 2,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Renewed_Strength_of_the_New_Day",
  },
  {
    name: "Stag Knight's Glory",
    summary:
      "Allows the target to make a single appropriate call with a weapon within the next 10 seconds",
    magnitude: 2,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Stag_Knight%27s_Glory",
  },
  {
    name: "Tenacity of Jotra",
    summary: "Grants a rank of fortitude for a season.",
    magnitude: 2,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Tenacity_of_Jotra",
  },
  {
    name: "Hammer of Thunder",
    summary:
      "Grants one use of IMPALE each day for a season with a great weapon.",
    magnitude: 3,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hammer_of_Thunder",
  },
  {
    name: "Strength of the Bull",
    summary: "Grants one rank of endurance for a season.",
    magnitude: 3,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Strength_of_the_Bull",
  },
  {
    name: "Swan's Cruel Wing",
    summary: "Grants one use of CLEAVE each day for a season with any weapon.",
    magnitude: 3,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Swan%27s_Cruel_Wing",
  },
  {
    name: "Swift Leaping Hare",
    summary:
      "Grants one use of STRIKEDOWN each day for a season with a pole-arm.",
    magnitude: 3,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Swift_Leaping_Hare",
  },
  {
    name: "Strong Ox, Golden Sun",
    summary:
      "Replaces Blessing of New Spring with enhanced production for a farm for two seasons.",
    magnitude: 4,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Strong_Ox,_Golden_Sun",
  },
  {
    name: "Stout Resolve of the Unyielding",
    summary: "Suppresses the effects of a traumatic wound until end of battle.",
    magnitude: 5,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Stout_Resolve_of_the_Unyielding",
  },
  {
    name: "Clad in Golden Raiment",
    summary:
      "Increase fighting force of a military unit by one rank if it takes a campaigning action.",
    magnitude: 6,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Clad_in_Golden_Raiment",
  },
  {
    name: "Skar's Gentle Push",
    summary: "Grant the target the shield skill for the season.",
    magnitude: 6,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Skar%27s_Gentle_Push",
  },
  {
    name: "Crimson Ward of Summer Stars",
    summary: "Grants two ranks of endurance while in mage armour for a season.",
    magnitude: 8,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Crimson_Ward_of_Summer_Stars",
  },
  {
    name: "From the Mouths of Babes",
    summary: "Sends a message to the eternal Meraud.",
    magnitude: 8,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/From_the_Mouths_of_Babes",
  },
  {
    name: "Star's Mantle",
    summary: "Grants a magician a rank of Extra mana",
    magnitude: 8,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Star%27s_Mantle",
  },
  {
    name: "Unbreakable Spirit, Unbreakable Blades",
    summary:
      "Grants ability to mend a weapon, implement or shield once a day for a season.",
    magnitude: 8,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unbreakable_Spirit,_Unbreakable_Blades",
  },
  {
    name: "Vigour of Youth",
    summary: "Grants three ranks of fortitude for a season.",
    magnitude: 9,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Vigour_of_Youth",
  },
  {
    name: "Chasuble of Majesty",
    summary:
      "Grants a priest the power to strengthen a ceremony with extra liao for a season.",
    magnitude: 10,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chasuble_of_Majesty",
  },
  {
    name: "Feast of Heroes",
    summary:
      "Enchants a military unit to provide five additional ranks if it takes a questing action.",
    magnitude: 10,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Feast_of_Heroes",
  },
  {
    name: "Golden Voyage",
    summary: "Grants five extra ranks to a fleet taking a questing action.",
    magnitude: 10,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Golden_Voyage",
  },
  {
    name: "Sutannir's Promise",
    summary:
      "Grants the ability to restore hero points to a group while in an area consecrated to Courage once each day for a season.",
    magnitude: 10,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sutannir%27s_Promise",
  },
  {
    name: "Sound of Drums",
    summary: "Grants two uses of unstoppable each day for a season.",
    magnitude: 11,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sound_of_Drums",
  },
  {
    name: "Delve Deep, Beneath the Mountain",
    summary:
      "Adds additional ingots and wealth to the production of a mine for a season.",
    magnitude: 12,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Delve_Deep,_Beneath_the_Mountain",
  },
  {
    name: "Gidyon's Refrain",
    summary: "Grants a source of spiritual strength, but only while singing.",
    magnitude: 12,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gidyon%27s_Refrain",
  },
  {
    name: "Glorious Crown of Enchantment",
    summary:
      "Grants a magician the ability to repeatedly empower their allies.",
    magnitude: 14,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Glorious_Crown_of_Enchantment",
  },
  {
    name: "Splendid Panoply of Knighthood",
    summary: "Grants one rank of endurance to a group for a season.",
    magnitude: 14,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Splendid_Panoply_of_Knighthood",
  },
  {
    name: "Talon of the Gryphon",
    summary:
      "Grants the ability to spend a hero point to call IMPALE with a one-handed spear.",
    magnitude: 15,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Talon_of_the_Gryphon",
  },
  {
    name: "Champions Shining Resolve",
    summary: "Grants two additional hero points for a season.",
    magnitude: 16,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Champions_Shining_Resolve",
  },
  {
    name: "Devastating Maul of Inga Tarn",
    summary:
      "Grants the ability to spend a hero point to call SHATTER with a great weapon.",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Devastating_Maul_of_Inga_Tarn",
  },
  {
    name: "Leonine Pavilion",
    summary:
      "Creates roleplay aura encouraging celebration and boasting in an area",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Leonine_Pavilion",
  },
  {
    name: "Piranhas Devour the Kraken",
    summary: "Grants five extra ranks to a fleet taking a campaigning action.",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Piranhas_Devour_the_Kraken",
  },
  {
    name: "Prowess of the Golden Magician",
    summary:
      "Grants one rank of Summer lore for a season and additional prowess when performing powerful rituals.",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Prowess_of_the_Golden_Magician",
  },
  {
    name: "Raise the Standard of War",
    summary:
      "Adds five ranks to a military unit that takes a campaigning action during the next season.",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Raise_the_Standard_of_War",
  },
  {
    name: "Mantle of Lordly Might",
    summary:
      "Grants three uses of Stay with Me or Get it Together every day for a season.",
    magnitude: 22,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mantle_of_Lordly_Might",
  },
  {
    name: "Mantle of the Kriegszauberer",
    summary:
      "Enchants a battle mage with three ranks of endurance and four personal mana while wearing mage armour",
    magnitude: 22,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mantle_of_the_Kriegszauberer",
  },
  {
    name: "Glory to the Sovereign",
    summary:
      "Grants two ranks of endurance and 2 uses of CLEAVE each day for a season.",
    magnitude: 24,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Glory_to_the_Sovereign",
  },
  {
    name: "Lions of Phoenix Reach",
    summary:
      "This enchantment summons a military unit of summer warriors by using the power of a mana site.",
    magnitude: 24,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Lions_of_Phoenix_Reach",
  },
  {
    name: "Challenge the Iron Duke",
    summary: "Binds the eternal Barien to provide a challenge and a reward.",
    magnitude: 30,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Challenge_the_Iron_Duke",
  },
  {
    name: "Remember the Fallen",
    summary: "Allows members of a small group to make calls in combat.",
    magnitude: 32,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Remember_the_Fallen",
  },
  {
    name: "Unbreakable Behemoth's Strength",
    summary: "Grants five ranks of endurance for a season.",
    magnitude: 36,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unbreakable_Behemoth%27s_Strength",
  },
  {
    name: "Might of the Myrmidon",
    summary:
      "Grants weapon master, shield, cleaving blow, mortal blow, strikedown and thrown skills for a season.",
    magnitude: 40,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Might_of_the_Myrmidon",
  },
  {
    name: "Hammers of the Brilliant Shore",
    summary:
      "Repairs the bastion of a target fortification over the coming season.",
    magnitude: 60,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hammers_of_the_Brilliant_Shore",
  },
  {
    name: "Stalwart Stand on Solid Ground",
    summary:
      "Prevents the bastion of a target fortification from being destroyed unless it is reduced to 0 strength.",
    magnitude: 60,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Stalwart_Stand_on_Solid_Ground",
  },
  {
    name: "Thundering Roar of the Lion-bound Horn",
    summary: "Allows one use of an area-effect repel call.",
    magnitude: 60,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Thundering_Roar_of_the_Lion-bound_Horn",
  },
  {
    name: "Golden Ramparts",
    summary: "Summons servants of Meraud to defend a fortification.",
    magnitude: 80,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Golden_Ramparts",
  },
  {
    name: "Frozen Citadel of Cathan Canae",
    summary:
      "Conjures a magical fortress and defenders into a region with the hills quality.",
    magnitude: 120,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Frozen_Citadel_of_Cathan_Canae",
  },
  {
    name: "Knights of Glory",
    summary:
      "Summons supernatural troops to fight alongside an enchanted campaign army.",
    magnitude: 120,
    realm: realms.Summer,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Knights_of_Glory",
  },
  {
    name: "Heaven's Spear Sunders the Mountain",
    summary:
      "Enchants a magician allowing them to spend mana to call CLEAVE with a staff.",
    magnitude: 8,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Heaven%27s_Spear_Sunders_the_Mountain",
  },
  {
    name: "Aspect of the Mountain",
    summary:
      "Grants a significant increase to the strength of a military unit when taking a guarding action.",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Aspect_of_the_Mountain",
  },
  {
    name: "Raise the Dragonsworn Cohort",
    summary:
      "Provides a powerful military unit for a season in return for a mine.",
    magnitude: 20,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Raise_the_Dragonsworn_Cohort",
  },
  {
    name: "Vital Strength of the Earth",
    summary:
      "Grants additional power to uses of the unstoppable and relentless skills while touching earth or stone",
    magnitude: 28,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Vital_Strength_of_the_Earth",
  },
  {
    name: "Crown of Phoenix Fire",
    summary: "Grants two ranks of endurance to a group for a season",
    magnitude: 32,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Crown_of_Phoenix_Fire",
  },
  {
    name: "Hook of the Hoarfrost Guardian",
    summary: "Grants four strikedowns a day with a pole-arm for a season",
    magnitude: 40,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hook_of_the_Hoarfrost_Guardian",
  },
  {
    name: "Pillars of Adamant",
    summary:
      "Reduces damage to bastions and other structures of white granite and mithril in the territory",
    magnitude: 50,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Pillars_of_Adamant",
  },
  {
    name: "Might of Vstaive",
    summary: "Strengthens a fortification",
    magnitude: 80,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Might_of_Vstaive",
  },
  {
    name: "Swords in the Noonday Sun",
    summary: "Enchants a campaign army granting soldiers supernatural prowess",
    magnitude: 80,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Swords_in_the_Noonday_Sun",
  },
  {
    name: "Stone's Unyielding Defiance",
    summary:
      "Enchants a fortification increasing the strength of the garrison by 1,500 and repairing the bastion over the coming season.",
    magnitude: 120,
    realm: realms.Summer,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Stone%27s_Unyielding_Defiance",
  },
  {
    name: "Anvil of Estavus",
    summary: "Mends an item that has been affected by SHATTER.",
    magnitude: 2,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Anvil_of_Estavus",
  },
  {
    name: "Arcane Mark",
    summary:
      "Places an enduring magical mark on a target that marks them as a member of a Conclave Order.",
    magnitude: 2,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Arcane_Mark",
  },
  {
    name: "Call Winged Messenger",
    summary:
      "Send a specially prepared message to a named individual in a known location.",
    magnitude: 2,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Call_Winged_Messenger",
  },
  {
    name: "Mark of Fellowship",
    summary:
      "Places an enduring magical mark on a target indicating their membership of an Imperial Sodality.",
    magnitude: 2,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mark_of_Fellowship",
  },
  {
    name: "Mark of Ownership",
    summary: "Marks a bonded item as owned.",
    magnitude: 2,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mark_of_Ownership",
  },
  {
    name: "Streams of Silver",
    summary: "Adds 24 rings to a business' production during the next season.",
    magnitude: 2,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Streams_of_Silver",
  },
  {
    name: "Blade Bites Back",
    summary:
      "Grants an extra use to a Biting Blade that has been used that day.",
    magnitude: 3,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Blade_Bites_Back",
  },
  {
    name: "Before the Throne of Estavus",
    summary: "Swaps raw materials for Autumn vis",
    magnitude: 4,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Before_the_Throne_of_Estavus",
  },
  {
    name: "Conspirator's Cloak",
    summary: "Grants an aura of confidence to a character.",
    magnitude: 4,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Conspirator%27s_Cloak",
  },
  {
    name: "Ephisis' Scale",
    summary: "Allows trade with the eternal Ephisis.",
    magnitude: 4,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ephisis%27_Scale",
  },
  {
    name: "Shared Mastery of the Magician's Guild",
    summary: "Grants knowledge of a spell known by a member of the coven.",
    magnitude: 4,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Shared_Mastery_of_the_Magician%27s_Guild",
  },
  {
    name: "Aid Once More",
    summary:
      "Enchants a magician with the ability to use a Volhov's Robe an additional time each day.",
    magnitude: 6,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Aid_Once_More",
  },
  {
    name: "Bulging at the Seams",
    summary:
      "Adds 6 additional ingots to the production of a mine over the next season.",
    magnitude: 6,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Bulging_at_the_Seams",
  },
  {
    name: "Ties that Bind",
    summary:
      "Divines the bonds, band affiliations, and nationality of a character.",
    magnitude: 6,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ties_that_Bind",
  },
  {
    name: "Mantle of the Golden Orator",
    summary:
      "Enhances a congregation for the next season granting additional 3 liao and 6 votes in the synod.",
    magnitude: 7,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mantle_of_the_Golden_Orator",
  },
  {
    name: "Chamber of Pallas",
    summary: "Creates roleplay aura of conviviality in location.",
    magnitude: 8,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chamber_of_Pallas",
  },
  {
    name: "Hand of the Maker",
    summary: "Divines information about the crafter of an item.",
    magnitude: 8,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hand_of_the_Maker",
  },
  {
    name: "Scrivener's Bloodmark",
    summary: "Creates a delayed curse between contractees.",
    magnitude: 8,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Scrivener%27s_Bloodmark",
  },
  {
    name: "Stance of the Constricting Scourge",
    summary:
      "Grants the ability to call ENTANGLE with weapon or implement once each day.",
    magnitude: 8,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Stance_of_the_Constricting_Scourge",
  },
  {
    name: "Twist of Moebius",
    summary:
      "Allows a coven to perform an extra ritual tomorrow at the cost of a ritual today.",
    magnitude: 8,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Twist_of_Moebius",
  },
  {
    name: "Winds of Fortune",
    summary:
      "Adds 120 rings to the resources produced by a fleet provided it takes a trading action.",
    magnitude: 8,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Winds_of_Fortune",
  },
  {
    name: "Ambassadorial Gatekeeper",
    summary: "Lets someone accompany a ritualist to the Hall of Worlds.",
    magnitude: 10,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ambassadorial_Gatekeeper",
  },
  {
    name: "Lure of Distant Shores",
    summary: "Grants five extra ranks to a fleet taking a trading action.",
    magnitude: 10,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Lure_of_Distant_Shores",
  },
  {
    name: "Rivers of Gold",
    summary:
      "Adds 180 rings to the production of a business in the next season.",
    magnitude: 12,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Rivers_of_Gold",
  },
  {
    name: "Barked Command of the Iron Serjant",
    summary: "Three targets gain partial weapon mastery for a day.",
    magnitude: 14,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Barked_Command_of_the_Iron_Serjant",
  },
  {
    name: "Brazen Claws of the Lictor",
    summary:
      "Grants a magician the ability to repeatedly entangle their opponents.",
    magnitude: 14,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Brazen_Claws_of_the_Lictor",
  },
  {
    name: "Timeless Hammer Rhythm",
    summary: "Grants an artisan the ability to craft an item overnight.",
    magnitude: 14,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Timeless_Hammer_Rhythm",
  },
  {
    name: "Gathering the Harvest",
    summary:
      "Replaces Strong Ox, Golden Sun and adds 400 rings to the production of a farm.",
    magnitude: 15,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gathering_the_Harvest",
  },
  {
    name: "Gift of the Wily Broker",
    summary:
      "Adds 1 liao, eight resources and 1 of each type of herb to production of a business over the next season.",
    magnitude: 15,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gift_of_the_Wily_Broker",
  },
  {
    name: "Sum of the Parts",
    summary: "Three participants contribute strength to a champion",
    magnitude: 15,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sum_of_the_Parts",
  },
  {
    name: "Circle of Gold",
    summary:
      "Five characters can use Stay With Me on each other once a day for a season.",
    magnitude: 16,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Circle_of_Gold",
  },
  {
    name: "Smooth Hands Shape The World",
    summary: "Grants ability to cast mend faster for a season.",
    magnitude: 19,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Smooth_Hands_Shape_The_World",
  },
  {
    name: "Balanced Scales of Lann",
    summary:
      "Grants one rank of Autumn lore for a season, and allows the trade of metal for magical power.",
    magnitude: 20,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Balanced_Scales_of_Lann",
  },
  {
    name: "Shadow of the Bronze Colossus",
    summary:
      "Grants four ranks of endurance to heavy armour wearer for a season.",
    magnitude: 21,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Shadow_of_the_Bronze_Colossus",
  },
  {
    name: "Like Water Through Your Fingers",
    summary:
      "Curses a character to lose three-quarters of all resource production for a year.",
    magnitude: 30,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Like_Water_Through_Your_Fingers",
  },
  {
    name: "Hand of the Dhomiro",
    summary: "Protects the personal resources in a territory from raiders",
    magnitude: 40,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hand_of_the_Dhomiro",
  },
  {
    name: "Inescapable Chains of Bitter Glass",
    summary: "Allows one use of MASS ENTANGLE.",
    magnitude: 40,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Inescapable_Chains_of_Bitter_Glass",
  },
  {
    name: "Bound by Common Cause",
    summary:
      "Enhances a campaign army to provide improved logistics and support",
    magnitude: 80,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Bound_by_Common_Cause",
  },
  {
    name: "Find the Best Path",
    summary:
      "Enchants an army letting them move through an additional territory.",
    magnitude: 80,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Find_the_Best_Path",
  },
  {
    name: "Brotherhood of Tian",
    summary: "Enchants an army providing additional natural resupply.",
    magnitude: 120,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Brotherhood_of_Tian",
  },
  {
    name: "Fire on the Water",
    summary: "Enchants an army to have the Seawatch quality",
    magnitude: 120,
    realm: realms.Autumn,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fire_on_the_Water",
  },
  {
    name: "Ethereal Courier",
    summary:
      "Send a specially prepared package to a named individual in a known location",
    magnitude: 10,
    realm: realms.Autumn,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ethereal_Courier",
  },
  {
    name: "Net of Gossamer Chains",
    summary: "Enchants a congregation to provide 3 autumn vis",
    magnitude: 14,
    realm: realms.Autumn,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Net_of_Gossamer_Chains",
  },
  {
    name: "Quick Study",
    summary: "Enchants a college of magic to speed codification of rituals",
    magnitude: 42,
    realm: realms.Autumn,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Quick_Study",
  },
  {
    name: "Bells of Silver and Brass",
    summary:
      "Restores the garrison of a target fortification over the coming season",
    magnitude: 60,
    realm: realms.Autumn,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Bells_of_Silver_and_Brass",
  },
  {
    name: "Eyes of the Hills",
    summary:
      "Enchants a campaign army changing its quality and granting supernatural ability to defend a territory with hills",
    magnitude: 80,
    realm: realms.Autumn,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Eyes_of_the_Hills",
  },
  {
    name: "An Echo of Life Remains",
    summary: "Identifies a corpse.",
    magnitude: 2,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/An_Echo_of_Life_Remains",
  },
  {
    name: "Black Iron Blade",
    summary: "Cuts all bonds on target.",
    magnitude: 2,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Black_Iron_Blade",
  },
  {
    name: "Fallow Fields and Dried Meat",
    summary: "Add 18 rings to the production of a farm over winter.",
    magnitude: 2,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fallow_Fields_and_Dried_Meat",
  },
  {
    name: "Hunger of the Draughir",
    summary:
      "Grants one rank of fortitude and the ability to eat anything for a season.",
    magnitude: 2,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hunger_of_the_Draughir",
  },
  {
    name: "Mark the Flesh Incorruptible",
    summary: "Preserves a corpse.",
    magnitude: 4,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mark_the_Flesh_Incorruptible",
  },
  {
    name: "Tribute to the Thrice-Cursed Court",
    summary: "Trades crafted items for Winter vis.",
    magnitude: 4,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Tribute_to_the_Thrice-Cursed_Court",
  },
  {
    name: "Words of Ending",
    summary: "Destroys the magic of a crafted item.",
    magnitude: 4,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Words_of_Ending",
  },
  {
    name: "Surcease of Sorrow",
    summary:
      "Kills a willing target and turns them into a pile of dust and ash.",
    magnitude: 6,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Surcease_of_Sorrow",
  },
  {
    name: "Wisdom of the Balanced Blade",
    summary: "Analyses a curse and provides information on how to break it.",
    magnitude: 6,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wisdom_of_the_Balanced_Blade",
  },
  {
    name: "Withering Touch of Frost",
    summary:
      "Curses a character to lose a quarter of farm, forest and herb garden production for a year.",
    magnitude: 6,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Withering_Touch_of_Frost",
  },
  {
    name: "Crumbling Flesh and Withering Limbs",
    summary:
      "Grants ability to call CLEAVE with a rod twice each day for a season.",
    magnitude: 8,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Crumbling_Flesh_and_Withering_Limbs",
  },
  {
    name: "Pakaanan's Iron Shutters",
    summary: "Seals a portal for ten minutes.",
    magnitude: 8,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Pakaanan%27s_Iron_Shutters",
  },
  {
    name: "Ruthless Vigilance, Healthy Crop",
    summary:
      "Enhances a herb garden, increasing production of each herb by two over next season.",
    magnitude: 8,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ruthless_Vigilance,_Healthy_Crop",
  },
  {
    name: "Traitor's Fate",
    summary:
      "Agree to let someone trigger a dangerous curse if they betray you.",
    magnitude: 8,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Traitor%27s_Fate",
  },
  {
    name: "Judgement of the Magisters",
    summary:
      "Grants a priest the power to strengthen the exorcism ceremony with extra liao for a season.",
    magnitude: 9,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Judgement_of_the_Magisters",
  },
  {
    name: "Freezing Brand of Irremais",
    summary: "Brands and influences a target.",
    magnitude: 10,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Freezing_Brand_of_Irremais",
  },
  {
    name: "Petrifying Command of the Tyrant",
    summary:
      "Grants a magician the ability to cast Paralysis twice per day as if they knew it without spending mana",
    magnitude: 10,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Petrifying_Command_of_the_Tyrant",
  },
  {
    name: "Ravenous Tongue of Entropy",
    summary:
      "Grants the ability to cast shatter, weakness, and paralysis as if you know them.",
    magnitude: 10,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ravenous_Tongue_of_Entropy",
  },
  {
    name: "Fight Tooth and Nail",
    summary: "Grants two uses of unstoppable each day for a season.",
    magnitude: 12,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Fight_Tooth_and_Nail",
  },
  {
    name: "Unending Onslaught",
    summary: "Grants two uses of relentless each day",
    magnitude: 12,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unending_Onslaught",
  },
  {
    name: "Wolves of the Hungry Sea",
    summary:
      "Grants five additional ranks to a fleet taking a guarding action.",
    magnitude: 12,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wolves_of_the_Hungry_Sea",
  },
  {
    name: "Pallid Flesh of the Dead King",
    summary:
      "Grants three ranks of endurance for a season at the cost of persistent venom.",
    magnitude: 13,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Pallid_Flesh_of_the_Dead_King",
  },
  {
    name: "Unyielding Constitution",
    summary:
      "Grants the ability to endure the effects of traumatic wounds for a season.",
    magnitude: 13,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unyielding_Constitution",
  },
  {
    name: "Bitter Mantle of the Leaden Crown",
    summary:
      "Curses a character with moments of self-doubt and an inability to recover hero points or personal mana naturally",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Bitter_Mantle_of_the_Leaden_Crown",
  },
  {
    name: "Hold Back Frozen Hunger",
    summary: "Wards an area against the dead.",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hold_Back_Frozen_Hunger",
  },
  {
    name: "Hungry Grasp of Despair",
    summary: "Grants a magician the ability to repeatedly weaken their foes.",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hungry_Grasp_of_Despair",
  },
  {
    name: "Sorin's Chastising Touch",
    summary:
      "Grants a magician the ability to repeatedly call CLEAVE with a rod.",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sorin%27s_Chastising_Touch",
  },
  {
    name: "There Is No Welcome Here",
    summary: "Ward an area against eternals and heralds.",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/There_Is_No_Welcome_Here",
  },
  {
    name: "Ward of the Black Waste",
    summary: "Wards an area against vallornspawn.",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ward_of_the_Black_Waste",
  },
  {
    name: "Coil of the Black Leech",
    summary:
      "Grants a target the ability to heal themselves when they cast weakness.",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Coil_of_the_Black_Leech",
  },
  {
    name: "Devastating Scythe of Anguish and Loss",
    summary: "Grants ability to IMPALE foes with a staff.",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Devastating_Scythe_of_Anguish_and_Loss",
  },
  {
    name: "Dreadful Ending",
    summary: "Destroys a Druj miasma pillar",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Dreadful_Ending",
  },
  {
    name: "Gnawing, Endless Hunger",
    summary:
      "Curses a character with endless hunger and inability to benefit from potions.",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gnawing,_Endless_Hunger",
  },
  {
    name: "Last Breath Echoes",
    summary:
      "Restores a terminal character for a short period before they die.",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Last_Breath_Echoes",
  },
  {
    name: "Sorin's Rite of Agony",
    summary:
      "Grants 1 rank of winter lore for a season, and additional prowess with curses, at the cost of an unhealing wound",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sorin%27s_Rite_of_Agony",
  },
  {
    name: "Retreat to the White Caves",
    summary: "Wards an area against heralds for a season",
    magnitude: 23,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Retreat_to_the_White_Caves",
  },
  {
    name: "Wardens of the Black Waste",
    summary: "Wards an area against vallorn creatures for a season",
    magnitude: 23,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wardens_of_the_Black_Waste",
  },
  {
    name: "Dreamscape of the Endless Hunt",
    summary:
      "Curses a character with nightmares and removes ability to recover hero points or mana naturally.",
    magnitude: 30,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Dreamscape_of_the_Endless_Hunt",
  },
  {
    name: "Icy Maw Devours the Spark of Essence",
    summary:
      "Curse a territory disrupting magicians, magical creatures, and mana sites.",
    magnitude: 30,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Icy_Maw_Devours_the_Spark_of_Essence",
  },
  {
    name: "Naeve's Twisting Blight",
    summary: "Blights all farms in a territory with a withering curse.",
    magnitude: 30,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Naeve%27s_Twisting_Blight",
  },
  {
    name: "Whispers through the Black Gate",
    summary: "Summons a dead spirit to answer questions.",
    magnitude: 30,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Whispers_through_the_Black_Gate",
  },
  {
    name: "Flower is Withered on the Stalk",
    summary:
      "Withers plant life in a region, damaging some magically created structures",
    magnitude: 36,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Flower_is_Withered_on_the_Stalk",
  },
  {
    name: "Inevitable Collapse into Ruin",
    summary: "Damages a battlefield fortification.",
    magnitude: 40,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Inevitable_Collapse_into_Ruin",
  },
  {
    name: "Curse of Decrepitude",
    summary: "Curses a target with persistent WEAKNESS for a year.",
    magnitude: 50,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Curse_of_Decrepitude",
  },
  {
    name: "Howling Despite of the Yawning Maw",
    summary: "Allows one use of MASS WEAKNESS.",
    magnitude: 50,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Howling_Despite_of_the_Yawning_Maw",
  },
  {
    name: "Winter's Ghosts",
    summary:
      "Curses a territory with misery, harming all personal resources save congregations.",
    magnitude: 50,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Winter%27s_Ghosts",
  },
  {
    name: "Grave's Treacherous Edge",
    summary: "Allows one use of MASS VENOM.",
    magnitude: 60,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Grave%27s_Treacherous_Edge",
  },
  {
    name: "Why Sulemaine Walked Away From The Baker",
    summary: "Enchants a campaign army to allow it to endure venomous attacks.",
    magnitude: 80,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Why_Sulemaine_Walked_Away_From_The_Baker",
  },
  {
    name: "Basalt Citadel",
    summary:
      "Conjures a temporary supernatural fortification to defend a ruined region",
    magnitude: 100,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Basalt_Citadel",
  },
  {
    name: "Quickening Cold Meat",
    summary:
      "Summons Winter spirits to create murderous animated corpses that fight alongside an enchanted army for a year.",
    magnitude: 120,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Quickening_Cold_Meat",
  },
  {
    name: "Wind of Mundane Silence",
    summary: "Destroys a regio permanently.",
    magnitude: 150,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wind_of_Mundane_Silence",
  },
  {
    name: "Wither the Seed",
    summary: "Drastically reduces the fertility of an area for a generation.",
    magnitude: 150,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Wither_the_Seed",
  },
  {
    name: "Arc of Sküld",
    summary:
      "A Thule ritual that drastically reduces the fertility of a territory for a decade.",
    magnitude: 200,
    realm: realms.Winter,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Arc_of_Sk%C3%BCld",
  },
  {
    name: "Treacher's Quill",
    summary: "Sends a message to the eternal Agramant",
    magnitude: 2,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Treacher%27s_Quill",
  },
  {
    name: "Mark of Agramant",
    summary:
      "Places an enduring magical mark on a target that can only be detected with detect magic",
    magnitude: 4,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Mark_of_Agramant",
  },
  {
    name: "Silence of the Bronze Bell",
    summary:
      "Grants a character with the dedicate skill the ability to remove auras with additional potency",
    magnitude: 12,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Silence_of_the_Bronze_Bell",
  },
  {
    name: "Chalice of Callidius",
    summary:
      "Allows a magician to gain extra personal mana when consuming something that restores mana..",
    magnitude: 14,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chalice_of_Callidius",
  },
  {
    name: "The Crimson Feast",
    summary:
      "With Agramant's aid, target gains three ranks of endurance for a season.",
    magnitude: 15,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/The_Crimson_Feast",
  },
  {
    name: "Unleash the Beasts Within",
    summary:
      "With Agramants aid, grants an additional three ranks to a military unit that takes a campaigning action.",
    magnitude: 16,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Unleash_the_Beasts_Within",
  },
  {
    name: "Chastise the Foolish",
    summary:
      "Curses a target making them unable to use religious skills for a year",
    magnitude: 20,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chastise_the_Foolish",
  },
  {
    name: "Thirst of the Devourer",
    summary:
      "With Agramant's aid, grants a target the ability to heal themselves when they successfully deliver an IMPALE",
    magnitude: 24,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Thirst_of_the_Devourer",
  },
  {
    name: "Loosen the Shackles",
    summary:
      "Summons the power of Agramant to enchant a campaign army, granting murderous hunger.",
    magnitude: 120,
    realm: realms.Winter,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Loosen_the_Shackles",
  },
  {
    name: "Ascetic Star of Atun",
    summary: "Removes venom.",
    magnitude: 2,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ascetic_Star_of_Atun",
  },
  {
    name: "Hakima's Glass",
    summary: "Divine details of bonded item or person.",
    magnitude: 2,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Hakima%27s_Glass",
  },
  {
    name: "Piercing Light of Revelation",
    summary: "Removes obscuring effects and opens night pouches.",
    magnitude: 2,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Piercing_Light_of_Revelation",
  },
  {
    name: "Horizon's Razor Edge",
    summary: "Grants ability to call CLEAVE with a weapon once each day.",
    magnitude: 3,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Horizon%27s_Razor_Edge",
  },
  {
    name: "Celestial Library",
    summary: "Delivers book or scroll to Eternal for possible destruction.",
    magnitude: 4,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Celestial_Library",
  },
  {
    name: "Distillation of Diverse Parts",
    summary: "Recover herbs from potion.",
    magnitude: 4,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Distillation_of_Diverse_Parts",
  },
  {
    name: "Gift of Knowledge",
    summary: "Delivers book or scroll to Phaleron in return for Prismatic Ink.",
    magnitude: 4,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gift_of_Knowledge",
  },
  {
    name: "Gralka's Gift to the Lost Seeker",
    summary: "Divines the current location of the caster.",
    magnitude: 4,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Gralka%27s_Gift_to_the_Lost_Seeker",
  },
  {
    name: "Illuminate the Higher Mind",
    summary:
      "Shares knowledge of one spell with another magician for a season.",
    magnitude: 4,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Illuminate_the_Higher_Mind",
  },
  {
    name: "Bright Lantern of Ophis",
    summary: "Analyses a magical effect.",
    magnitude: 6,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Bright_Lantern_of_Ophis",
  },
  {
    name: "Clear Lens of the Eternal River",
    summary: "Divines the historical significance of the immediate area.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Clear_Lens_of_the_Eternal_River",
  },
  {
    name: "Crystal Clarity of the Rational Soul",
    summary: "Grants an aura of calm and serenity to a character for a day.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Crystal_Clarity_of_the_Rational_Soul",
  },
  {
    name: "Discern the Marked Allegiance",
    summary: "Divines the number of magical marks possessed by a character.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Discern_the_Marked_Allegiance",
  },
  {
    name: "Revelation of the Jewel's Sparkling Heart ",
    summary:
      "Adds 8 additional ingots to the production of a mine over the next season.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Revelation_of_the_Jewel%27s_Sparkling_Heart",
  },
  {
    name: "Sign of Aesh",
    summary:
      "Reduces the magnitude of the next ritual you cast by yourself by 2.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sign_of_Aesh",
  },
  {
    name: "Skein of Years",
    summary:
      "When the ritual is complete, the ritualists receive a vision during which key events in the history of the target item are revealed.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Skein_of_Years",
  },
  {
    name: "Solace of Chimes",
    summary: "Creates a calm roleplay aura.",
    magnitude: 8,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Solace_of_Chimes",
  },
  {
    name: "Chimes of Annulment",
    summary: "Suppresses the effect of a Druj miasma focus for one minute.",
    magnitude: 10,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Chimes_of_Annulment",
  },
  {
    name: "Eyes of the Soul's Past",
    summary: "Reveals information about a past-life vision",
    magnitude: 10,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Eyes_of_the_Soul%27s_Past",
  },
  {
    name: "Revelations of the Past",
    summary:
      "When the ritual is complete, the ritualists and one other person receive a vision during which key events in the history of the target item are revealed.",
    magnitude: 10,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Revelations_of_the_Past",
  },
  {
    name: "Sharp Eyes of the Corsair",
    summary:
      "Grants two extra ranks to a military unit taking a scouting action.",
    magnitude: 10,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sharp_Eyes_of_the_Corsair",
  },
  {
    name: "Sular's Promise",
    summary: "Grants six extra ranks to a fleet taking a trading action.",
    magnitude: 12,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Sular%27s_Promise",
  },
  {
    name: "Eye of the High Places",
    summary: "Divines large-scale effects on a territory.",
    magnitude: 14,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Eye_of_the_High_Places",
  },
  {
    name: "Eyes of the Sun and Moon",
    summary: "Divines details of campaign forces in a territory.",
    magnitude: 14,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Eyes_of_the_Sun_and_Moon",
  },
  {
    name: "Ascendance of the Highest Mind",
    summary:
      "Target learns up to three spells known by the coven for a season.",
    magnitude: 15,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Ascendance_of_the_Highest_Mind",
  },
  {
    name: "Alignment of Mind and Blade",
    summary:
      "Grant the use of one impale each day for a season when wielding one-handed weapon or one-handed spear.",
    magnitude: 18,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Alignment_of_Mind_and_Blade",
  },
  {
    name: "Swim Leviathan's Depth",
    summary:
      "Asks a specific question of the eternal Leviathan to divine a past cause or event that has led to a present-day state of affairs or consequence.",
    magnitude: 18,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Swim_Leviathan%27s_Depth",
  },
  {
    name: "Kimus' Glaring Eye",
    summary: "Grants the ability to use repel on two targets at once.",
    magnitude: 19,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Kimus%27_Glaring_Eye",
  },
  {
    name: "Standing at the Threshold",
    summary: "Allows a coven to perform an extra ritual each day for a season.",
    magnitude: 19,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Standing_at_the_Threshold",
  },
  {
    name: "Carve the Crystal Guardian",
    summary:
      "Transforms a mana site into a powerful military unit for a season.",
    magnitude: 20,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Carve_the_Crystal_Guardian",
  },
  {
    name: "Combing the Beach",
    summary: "Provides guidance from the eternal Roshanwe.",
    magnitude: 20,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Combing_the_Beach",
  },
  {
    name: "Crystalline Focus of Aesh",
    summary:
      "Grants one rank of Day lore for a season and additional prowess when performing divination rituals.",
    magnitude: 20,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Crystalline_Focus_of_Aesh",
  },
  {
    name: "Garden of Teth-Anon",
    summary:
      "Grants members of a coven +1 rank when performing a ritual they have not mastered.",
    magnitude: 23,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Garden_of_Teth-Anon",
  },
  {
    name: "Transcendent Mastery",
    summary: "Target gains all spell knowledge.",
    magnitude: 26,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Transcendent_Mastery",
  },
  {
    name: "All the World in a Grain of Sand",
    summary: "Curses a character with madness that prevents ritual casting.",
    magnitude: 30,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/All_the_World_in_a_Grain_of_Sand",
  },
  {
    name: "Netweaver's Eye",
    summary:
      "Divines whether the target has performed specific magic in the last three days",
    magnitude: 30,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Netweaver%27s_Eye",
  },
  {
    name: "Clarity of the Master Strategist",
    summary:
      "Enchants an army granting additional strength towards determining victory in a campaign.",
    magnitude: 80,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Clarity_of_the_Master_Strategist",
  },
  {
    name: "Revelatory Light of the Empyrean Spheres",
    summary: "Grants one use of area-of-effect paralysis.",
    magnitude: 150,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Revelatory_Light_of_the_Empyrean_Spheres",
  },
  {
    name: "Bright Eyes Gleam in the Depths",
    summary: "Enchants the Empire with power drawn from the Day realm.",
    magnitude: 210,
    realm: realms.Day,
    lore: loreTypes.Imperial,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Bright_Eyes_Gleam_in_the_Depths",
  },
  {
    name: "Resolution of Falling Stars",
    summary:
      "Grants a magician the ability to overcome roleplaying effects by spending personal mana",
    magnitude: 6,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Resolution_of_Falling_Stars",
  },
  {
    name: "Peregrine and Ichimos",
    summary:
      "Enchants a military unit to grant additional two additional ranks when taking a guarding action.",
    magnitude: 10,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Peregrine_and_Ichimos",
  },
  {
    name: "Blades of Clear Sight",
    summary:
      "Enchants a character who has the Weapon master skill to call IMPALE three times per day",
    magnitude: 14,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Blades_of_Clear_Sight",
  },
  {
    name: "Irresistible Stance of Force and Focus",
    summary: "Enchants a magician to allow them to cast REPEL four times a day",
    magnitude: 14,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Irresistible_Stance_of_Force_and_Focus",
  },
  {
    name: "Arete and the Fields of War",
    summary:
      "Enchants a warrior with various abilities dependent on weapons and armour",
    magnitude: 16,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Arete_and_the_Fields_of_War",
  },
  {
    name: "A Light That Moves",
    summary:
      "Enchants a congregation for a season so that it provides additional votes and liao at the next summit",
    magnitude: 18,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/A_Light_That_Moves",
  },
  {
    name: "A Perfect Moment",
    summary:
      "Enchants a character granting them the marksman skill for a season",
    magnitude: 22,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/A_Perfect_Moment",
  },
  {
    name: "Guardian Gate",
    summary:
      "Enchants a fortification to gather information about a territory and impede spy networks",
    magnitude: 80,
    realm: realms.Day,
    lore: loreTypes.Urizen,
    url: "https://www.profounddecisions.co.uk/empire-wiki/Guardian_Gate",
  },
];

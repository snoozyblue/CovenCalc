// Name			:	SiteUtilities.tsx
// Date Created	:	01/01/2027
// Author		:	Ceryl Lake
// Purpose:		:	A place to store small components and simple functions that assist with layout and presentation
//                  across the whole site.
// ------------------------------------------------
// FUNCTIONS, INTERFACES ETC
// RuneIcon();    Returns the right image for the specified realm. Arguments are the realm in question, and how big the
//                image should be.

import DayRune from "../src/DayRune.png";
import NightRune from "../src/NightRune.png";
import SpringRune from "../src/SpringRune.png";
import SummerRune from "../src/SummerRune.png";
import AutumnRune from "../src/AutumnRune.png";
import WinterRune from "../src/WinterRune.png";

interface RuneIconProps {
  realm: string;
  size: string;
}

// Quick lil component to return the right icon for realms.
// "realm" is the icon in question, "size" how big in pixels square it'll be
export function RuneIcon({ realm, size }: RuneIconProps) {
  switch (realm) {
    case "day":
      return (
        <>
          <div className={size}>
            <img src={DayRune} alt="Day Rune" />
          </div>
        </>
      );
    case "night":
      return (
        <>
          <div className={size}>
            <img src={NightRune} alt="Night Rune" />
          </div>
        </>
      );
    case "spring":
      return (
        <>
          <div className={size}>
            <img src={SpringRune} alt="Spring Rune" />
          </div>
        </>
      );
    case "summer":
      return (
        <>
          <div className={size}>
            <img src={SummerRune} alt="Summer Rune" />
          </div>
        </>
      );
    case "autumn":
      return (
        <>
          <div className={size}>
            <img src={AutumnRune} alt="Autumn Rune" />
          </div>
        </>
      );
    case "winter":
      return (
        <>
          <div className={size}>
            <img src={WinterRune} alt="Winter Rune" />
          </div>
        </>
      );
    default:
      throw new Error("That's not a bloody realm you numpty!!");
  }
}

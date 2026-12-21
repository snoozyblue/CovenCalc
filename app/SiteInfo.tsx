// A place to update any info once that needs to be displayed in multiple places.

export default function SiteInfo(property: string) {
  switch (property) {
    // Current version of the app.
    case "version": {
      return "1.0";
    }
    default: {
      return undefined;
    }
  }
}

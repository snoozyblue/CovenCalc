// A place to update any info once that needs to be displayed in multiple places.

export default function SiteInfo(property: string) {
  switch (property) {
    // Current version of the app.
    case "version": {
      return "0.0.2 Pre-Alpha";
    }

    // Date this project was officially started, according to file explorer anyhow
    case "date_created": {
      return "15/12/2026";
    }

    // Date the first build was made public.
    case "date_released": {
      return "Not Yet!";
    }

    // Date the last update was pushed.
    case "last_update": {
      return "21/12/2026";
    }
    default: {
      return undefined;
    }
  }
}

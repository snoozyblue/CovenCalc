// A place to update any info once that needs to be displayed in multiple places.

export default function SiteInfo(property: string) {
  switch (property) {
    // Current version of the app.
    case "version": {
      return "0.0.4 Pre-Alpha";
    }

    // Date the last update was pushed.
    case "last_update": {
      return "28/12/2026";
    }

    // Date this project was officially started, according to file explorer anyhow
    case "date_created": {
      return "15/12/2026";
    }

    // Date the first build was made public.
    case "date_released": {
      return "Not Yet!";
    }

    default: {
      return undefined;
    }
  }
}

window.WW=window.WW||{};
/* Minimum and suggested lens shades. Source: OSHA eye-protection fact sheet,
   which reproduces ANSI Z49.1. "sug: null" means no suggestion is published. */
WW.shade = {
    smaw: { name: "Stick (SMAW)", bands: [
      { label: "Under 60 A", min: 7, sug: null }, { label: "60 to 160 A", min: 8, sug: 10 },
      { label: "160 to 250 A", min: 10, sug: 12 }, { label: "250 to 550 A", min: 11, sug: 14 } ] },
    gmaw: { name: "MIG and flux-core (GMAW, FCAW)", bands: [
      { label: "Under 60 A", min: 7, sug: null }, { label: "60 to 160 A", min: 10, sug: 11 },
      { label: "160 to 250 A", min: 10, sug: 12 }, { label: "250 to 500 A", min: 10, sug: 14 } ] },
    gtaw: { name: "TIG (GTAW)", bands: [
      { label: "Under 50 A", min: 8, sug: 10 }, { label: "50 to 150 A", min: 8, sug: 12 },
      { label: "150 to 500 A", min: 10, sug: 14 } ] }
  };

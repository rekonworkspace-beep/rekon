import { facts } from "./facts";

// An array so a multi location slider can be added later without a rewrite.
export type Location = {
  id: string;
  name: string;
  main: boolean;
  address: string;
  mapsEmbedUrl?: string;
  geo?: { lat: number; lng: number };
};

export const locations: Location[] = [
  {
    id: "hsr-layout",
    name: "Rekon Workspace, HSR Layout",
    main: true,
    address: facts.address,
    mapsEmbedUrl: facts.mapsEmbedUrl,
    geo: facts.geo,
  },
];

export const mainLocation = () => locations.find((l) => l.main) ?? locations[0];

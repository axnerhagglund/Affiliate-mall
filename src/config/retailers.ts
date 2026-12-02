/**
 * Stores this site links to. A new site starts with plain links to the stores'
 * product pages (`affiliate: false`) and switches each store to its network's
 * tracking links once the programme is approved (`affiliate: true`).
 * `subIdParam` is the query parameter the network reads to report which page
 * a sale came from. See docs/06-affiliate.md.
 */
export type Retailer = {
  /** Shown on buttons: "Köp på {name}". */
  name: string;
  /** The network the store's programme is in, or will be applied to. */
  network: "adtraction" | "awin" | "addrevenue" | "cj" | "tradedoubler" | "direkt";
  /**
   * true once the programme is approved and the offers in products.json are
   * tracking links. false while they are plain links to the store: then no
   * sub-id is added and nothing is labelled as an ad or commission.
   */
  affiliate: boolean;
  /** Query parameter for the article slug, or null when the network has none. */
  subIdParam: string | null;
  /**
   * Hosts the store's affiliate links and product images use. MDX may never link
   * to them directly (a test checks it); every link goes through products.json.
   */
  hosts: string[];
};

export const retailers: Record<string, Retailer> = {
  // Examples: Butik A is approved, Butik B still gets plain links.
  "butik-a": { name: "Butik A", network: "adtraction", affiliate: true, subIdParam: "epi", hosts: ["butik-a.example"] },
  "butik-b": { name: "Butik B", network: "awin", affiliate: false, subIdParam: "clickref", hosts: ["butik-b.example"] },
};

/** Tracking hosts of the networks themselves, which MDX must not link to either. */
export const networkHosts = [
  "track.adtraction.com",
  "awin1.com",
  "addrevenue.io",
  // CJ Affiliate click domains
  "anrdoezrs.net",
  "dpbolvw.net",
  "jdoqocy.com",
  "kqzyfj.com",
  "tkqlhce.com",
  // Tradedoubler
  "clk.tradedoubler.com",
];

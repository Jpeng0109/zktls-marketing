// Phase 3: Twitter / LinkedIn signal scraper interfaces
export interface ScraperSignal {
  platform: "twitter" | "linkedin";
  author: string;
  handle: string;
  text: string;
  url: string;
  postedAt: string;
}

export interface ScraperAdapter {
  fetchSignals(query: string): Promise<ScraperSignal[]>;
}

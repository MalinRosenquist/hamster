import { TraderaSearchItem } from "@/models/TraderaSearchItem";
import "server-only";

const DEFAULT_CATEGORY_ID = 180405; // LEGO-set category ID on Tradera

// Convert set number to its base form (e.g. "8009-1" -> "8009")
function toBaseSetNumber(value: string): string {
  const base = value.split("-")[0]?.trim();
  return base || value.trim();
}

/**
 * Calls Tradera REST API V4 search/advanced and returns the parsed JSON response.
 */
export async function traderaSearch(
  query: string
): Promise<{ items?: TraderaSearchItem[] }> {
  // Read credentials from environment variables.
  const appId = process.env.TRADERA_APP_ID;
  const appKey = process.env.TRADERA_APP_KEY;

  if (!appId || !appKey) {
    throw new Error("Missing TRADERA_APP_ID / TRADERA_APP_KEY in env");
  }

  const body = {
    searchWords: toBaseSetNumber(query),
    categoryId: DEFAULT_CATEGORY_ID,
    searchInDescription: true,
    itemsPerPage: 20,
    pageNumber: 1,
    orderBy: "Relevance",
    onlyItemsWithThumbnail: true,
  };

  // Send request to Tradera SearchService endpoint.
  const res = await fetch("https://api.tradera.com/v4/search/advanced", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-App-Id": appId,
      "X-App-Key": appKey,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status} from Tradera: ${errorText.slice(0, 2000)}`);
  }

  const data = await res.json();
  return data;
}

export async function traderaSearchItems(
  query: string
): Promise<TraderaSearchItem[]> {
  const data = await traderaSearch(query);
  return data.items ?? [];
}

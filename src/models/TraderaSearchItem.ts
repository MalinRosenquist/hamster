export type TraderaSearchItem = {
  id?: number;
  shortDescription?: string;
  longDescription?: string;
  itemUrl?: string;
  thumbnailLink?: string;
  imageLinks?: { url?: string; format?: string }[];
  endDate?: string;
  maxBid?: number;
  buyItNowPrice?: number;
};

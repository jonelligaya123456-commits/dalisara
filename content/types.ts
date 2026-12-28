export type SeasonRates = {
  green: number;
  high: number;
  festive: number;
};

export type Accommodation = {
  slug: string;
  name: string;
  count: number;
  size: number;
  role: string;
  summary: string;
  story: string;
  standardOccupancy: string;
  maximumOccupancy: string;
  bedding: string[];
  bath: string[];
  outlook: string;
  location: string;
  outdoor: string[];
  amenities: string[];
  accessibility?: string;
  rates: SeasonRates;
  imageKey: "interior" | "poolVilla" | "horizon" | "groveWalk" | "familyPoolVilla" | "dalisaraHouse";
};

export type MediaAsset = {
  id: string;
  src: string;
  classification:
    | "fictional Dalisara representation"
    | "generic generated editorial atmosphere";
  method: string;
  rights: string;
  acquisitionDate: string;
  ratio: "21:9" | "3:2" | "4:5";
  subjectPosition: string;
  job: string;
  status: "owner-approved current portfolio release asset";
  alt: string;
};

export interface Vehicle {
  id: string;
  name: string;
  sub: string;
  price: string;
  priceNum: number;
  score: number;
  nb: string;
  make: string;
  model: string;
  fuel: string;
  body: string;
  img: string;
  desc: string;
  g1?: string;
  g2?: string;
  fill?: string;
  url?: string;
  image?: string;
  images?: string[];
  city?: string;
  km?: number;
  year?: number;
  transmission?: string;
  source?: string;
  inventoryType?: "neuf" | "occasion";
  phone?: string | null;
  phoneDisplay?: string | null;
  phoneHref?: string | null;
  whatsappHref?: string | null;
  sellerName?: string | null;
}

export interface ModelFact {
  pros: string[];
  cons: string[];
  verdict: string;
}

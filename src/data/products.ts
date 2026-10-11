import sahar from "@/assets/p-sahar.jpg";
import layla from "@/assets/p-layla.jpg";
import rania from "@/assets/hero-dress.jpg";
import inaya from "@/assets/p-inaya.jpg";
import zara from "@/assets/p-zara.jpg";
import mehr from "@/assets/p-mehr.jpg";
import aiza from "@/assets/p-aiza.jpg";
import noor from "@/assets/p-noor.jpg";

export type Category = "Abayas" | "Dresses" | "Co-ord Sets" | "Accessories";
export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  badge?: "New" | "Sale";
  colors: { name: string; hex: string }[];
  image: string;
  description: string;
}

export const categories = ["All", "Abayas", "Dresses", "Co-ord Sets", "Accessories"] as const;

export const products: Product[] = [
  { id: "sahar", name: "Sahar Pleated Abaya", category: "Abayas", price: 8500, badge: "New", colors: [{ name: "Black", hex: "#1f1b19" }, { name: "Beige", hex: "#d9c6a8" }], image: sahar, description: "Softly pleated from shoulder to hem, with flared sleeves that move with you." },
  { id: "layla", name: "Layla Kimono Abaya", category: "Abayas", price: 9900, oldPrice: 12500, badge: "Sale", colors: [{ name: "Taupe", hex: "#9c8b7c" }, { name: "Olive", hex: "#6b6b47" }], image: layla, description: "An open kimono silhouette with wide sleeves, made for effortless layering." },
  { id: "rania", name: "Rania Maxi Dress", category: "Dresses", price: 7200, badge: "New", colors: [{ name: "Blush", hex: "#e3c4bd" }, { name: "Ivory", hex: "#f4efe6" }], image: rania, description: "A flowing chiffon maxi with a gathered waist and bishop sleeves." },
  { id: "inaya", name: "Inaya Wrap Dress", category: "Dresses", price: 6400, oldPrice: 8000, badge: "Sale", colors: [{ name: "Sage", hex: "#9aab8f" }, { name: "Navy", hex: "#2b3550" }], image: inaya, description: "A flattering wrap with a tie waist and soft balloon sleeves." },
  { id: "zara", name: "Zara Linen Co-ord", category: "Co-ord Sets", price: 6800, badge: "New", colors: [{ name: "Sand", hex: "#cdbb9f" }, { name: "White", hex: "#fbfaf7" }], image: zara, description: "A breathable linen longline shirt with matching wide-leg trousers." },
  { id: "mehr", name: "Mehr Satin Co-ord", category: "Co-ord Sets", price: 7900, colors: [{ name: "Champagne", hex: "#e6d3b3" }, { name: "Black", hex: "#1f1b19" }], image: mehr, description: "Liquid satin top and trousers for evenings that call for quiet shine." },
  { id: "aiza", name: "Aiza Pearl Hijab Pin Set", category: "Accessories", price: 1800, badge: "New", colors: [{ name: "Gold", hex: "#c9a86a" }], image: aiza, description: "Six gold-tone pins finished with lustrous faux pearls." },
  { id: "noor", name: "Noor Structured Tote", category: "Accessories", price: 5500, oldPrice: 6500, badge: "Sale", colors: [{ name: "Tan", hex: "#a8693b" }, { name: "Black", hex: "#1f1b19" }], image: noor, description: "A roomy structured tote in smooth vegan leather." },
];

export const formatPrice = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;

/** Site content served by the API — mirrors the Leogix homepage copy. */

export type ProductStatus = "live" | "soon";

export interface Product {
  slug: "sales" | "ask" | "support";
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  logo: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "sales",
    name: "Leogix Sales",
    tagline: "Calls every lead, books the visit",
    description: "Calls every lead, follows up and books the site visit.",
    status: "live",
    logo: "/assets/leogix-sales-logo-sm.png",
  },
  {
    slug: "ask",
    name: "Leogix Ask",
    tagline: "Answers any question",
    description: "Answers any question in plain, simple words.",
    status: "live",
    logo: "/assets/leogix-ask-logo-sm.png",
  },
  {
    slug: "support",
    name: "Leogix Support",
    tagline: "Help after the sale",
    description: "Picks up when your customers need help after the sale.",
    status: "soon",
    logo: "/assets/leogix-support-logo-sm.png",
  },
];

export const CONTENT = {
  hero: {
    eyebrow: "One family of RI products",
    title: ["Real Intelligence.", "Not artificial."],
    subtitle:
      "Leogix is an ecosystem of RI products that think, learn and work together, starting with Sales, Ask and Support.",
  },
  core: {
    name: "Leogix Core",
    description: "One brain that learns from every conversation and shares it with every product.",
  },
  stats: [
    { value: "RI", title: "Real Intelligence", text: "Understands context and intent the way people do, not just keywords." },
    { value: "1 mind", title: "One intelligence across everything", text: "Every product thinks with the same Leogix brain, so knowledge never sits in silos." },
    { value: "3+ products", title: "One growing family", text: "Sales, Ask and Support today, with more on the way." },
    { value: "0 silos", title: "Everything connected", text: "Knowledge and context flow freely across every Leogix product." },
    { value: "∞ learning", title: "Smarter every day", text: "What one product learns, every product knows." },
  ],
  beliefs: [
    { no: "01", title: "It understands, not just responds.", text: "Real intelligence grasps context and intent, not only keywords." },
    { no: "02", title: "It learns from every moment.", text: "Each interaction makes the whole ecosystem a little wiser." },
    { no: "03", title: "It works as one.", text: "No product is an island. Knowledge flows between all of them." },
    { no: "04", title: "It stays human.", text: "Intelligence should feel natural, honest and easy for anyone to use." },
  ],
  trust: [
    { title: "Your data stays yours", text: "Leogix never sells your data, and you decide what’s kept." },
    { title: "Private by design", text: "Each business’s information is kept separate and protected." },
    { title: "Honest RI", text: "Always says it’s RI, and hands over to a person when needed." },
    { title: "Always improving safely", text: "Every update is tested before it reaches you." },
  ],
};

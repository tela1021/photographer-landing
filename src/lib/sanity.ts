import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-01-01",
  useCdn: process.env.NODE_ENV === "production",
});

// GROQ queries
export const photographerQuery = `*[_type == "photographer"][0]`;

export const portfolioItemsQuery = `*[_type == "portfolioItem"] | order(orderRank asc) {
  _id,
  title,
  slug,
  category,
  year,
  "image": image.asset->url,
  description
}`;

export const testimonialsQuery = `*[_type == "testimonial"] | order(orderRank asc) {
  _id,
  clientName,
  "clientImage": clientImage.asset->url,
  text,
  rating
}`;

export const servicesQuery = `*[_type == "service"] | order(orderRank asc) {
  _id,
  title,
  description,
  priceFrom,
  "image": image.asset->url
}`;

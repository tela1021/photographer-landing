export default {
  name: "portfolioItem",
  type: "document",
  title: "Portfolio Item",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "slug", type: "slug", title: "Slug" },
    { name: "category", type: "string", title: "Category", options: { list: ["Portraits", "Nature", "Street", "Events", "Commercial"] } },
    { name: "year", type: "number", title: "Year" },
    { name: "image", type: "image", title: "Image", options: { hotspot: true } },
    { name: "description", type: "text", title: "Description" },
    { name: "orderRank", type: "number", title: "Order" },
  ],
};

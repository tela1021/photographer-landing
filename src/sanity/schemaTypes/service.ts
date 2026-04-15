export default {
  name: "service",
  type: "document",
  title: "Service",
  fields: [
    { name: "title", type: "string", title: "Service Name" },
    { name: "description", type: "text", title: "Description" },
    { name: "priceFrom", type: "number", title: "Price From" },
    { name: "image", type: "image", title: "Service Image", options: { hotspot: true } },
    { name: "orderRank", type: "number", title: "Order" },
  ],
};

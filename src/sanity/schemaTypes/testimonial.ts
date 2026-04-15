export default {
  name: "testimonial",
  type: "document",
  title: "Testimonial",
  fields: [
    { name: "clientName", type: "string", title: "Client Name" },
    { name: "clientImage", type: "image", title: "Client Photo", options: { hotspot: true } },
    { name: "text", type: "text", title: "Review Text" },
    { name: "rating", type: "number", title: "Rating (1-5)", validation: (Rule: any) => Rule.min(1).max(5) },
    { name: "orderRank", type: "number", title: "Order" },
  ],
};

export default {
  name: "photographer",
  type: "document",
  title: "Photographer",
  fields: [
    { name: "name", type: "string", title: "Name" },
    { name: "tagline", type: "string", title: "Tagline" },
    { name: "bio", type: "array", of: [{ type: "block" }], title: "Biography" },
    { name: "portrait", type: "image", title: "Portrait Photo", options: { hotspot: true } },
    { name: "yearsOfExperience", type: "number", title: "Years of Experience" },
    { name: "totalShoots", type: "number", title: "Total Shoots" },
    { name: "totalPhotos", type: "number", title: "Total Photos" },
    { name: "totalClients", type: "number", title: "Total Clients" },
  ],
};

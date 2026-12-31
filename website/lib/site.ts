// Single place for confirmed contact details. Leave a value empty until it is confirmed: every link, form action and footer line that uses it stays hidden.
export const SITE = {
  email: "",
  whatsapp: "", // digits only, with country code, e.g. 94771234567
  phone: "",
  address: "",
  social: [] as [string, string][], // [["Instagram", "https://..."]]
  mapQuery: "Tangalle, Sri Lanka", // swap for the exact address or coordinates once confirmed
};

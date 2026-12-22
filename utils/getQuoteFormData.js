export const quoteConsentText =
  "By requesting a quote, you agree that Move Masters can use your details to respond to your enquiry.";

export const quoteMoveTypes = [
  { value: "single_item", label: "Single item", propertyType: "" },
  { value: "house", label: "House move", propertyType: "Residential" },
  { value: "office", label: "Office move", propertyType: "Commercial" },
  { value: "senior_citizen", label: "Senior citizen move", propertyType: "Residential" },
];

export const getQuoteFormData = [
  { id: "pickUpAddress", label: "Moving from", type: "address" },
  { id: "dropOffAddress", label: "Moving to", type: "address" },
  {
    id: "firstname",
    label: "First name",
    type: "text",
    required: true,
    autoComplete: "given-name",
    validation: (value) => value.trim().length > 2,
    errorMessage: "First name should be at least 3 characters long",
  },
  {
    id: "email",
    label: "Email address",
    type: "email",
    required: true,
    autoComplete: "email",
    validation: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    errorMessage: "Enter a valid email address",
  },
  {
    id: "phone",
    label: "Phone number",
    type: "tel",
    required: true,
    autoComplete: "tel",
    validation: (value) => value.replace(/\D/g, "").length > 6,
    errorMessage: "Please enter a valid phone number",
  },
  { id: "message", label: "Message", type: "textarea" },
];

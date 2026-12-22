import { sitePhone } from "@/utils/siteInfo.mjs";

export const contactInfo = {
  info: [
    sitePhone && {
      ...sitePhone,
      icon: {
        url: "/phone.png",
        alt: "phone icon",
      },
    },
    {
      url: "mailto:movemasterswk@gmail.com",
      label: "movemasterswk@gmail.com",
      icon: {
        url: "/email.png",
        alt: "Email icon",
      },
    },
  ].filter(Boolean),
};

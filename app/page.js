import Header from "@/Components/UI/Header/Header";
import FormSection from "@/Components/UI/Layout/Sections/FormSection/FormSection";
import RowSection from "@/Components/UI/Layout/Sections/RowSection/RowSection";
import Footer from "@/Components/UI/Footer/Footer";
import GoogleReviewsCarousel from "@/Components/UI/GoogleReviews/GoogleReviewsCarousel";
import googleReviews from "@/data/google-reviews.json";
import AreasCovered from "@/Components/UI/AreasCovered/AreasCovered";
import { siteName, sitePhone } from "@/utils/siteInfo.mjs";

const description =
  "Hamilton house movers. Two movers and a truck for $65 per half hour, with packing help and furniture protection. Get a free moving quote.";

const truckPhoto = {
  url: "/move-masters-moving-truck.png",
  alt: "A Move Masters mover loading a truck",
  width: 1024,
  height: 575,
};

export const metadata = {
  title: `House Movers Hamilton | ${siteName}`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `House Movers Hamilton | ${siteName}`,
    description,
    siteName,
    url: "/",
    type: "website",
    locale: "en_NZ",
    images: [truckPhoto],
  },
};

const serviceDescription = `
  <p>Tell us what you’re moving and where it needs to go. We’ll put together a quote based on the help you need.</p>
  <ul>
    <li>House and flat moves</li>
    <li>Office relocations</li>
    <li>Furniture pickups and deliveries</li>
    <li>Moving assistance for seniors</li>
    <li>Backload moves</li>
    <li>Piano and pool table moves</li>
    <li>Rubbish removal</li>
  </ul>
`;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <FormSection
          title={<>Hamilton house movers.<span>Moved with care.</span></>}
          description="From flats to family homes, our Hamilton team wraps, loads and moves your furniture safely to your new place."
          phone={sitePhone}
          usp={{
            text_usp: [
                            { value: "$65/half hour" },

              { value: "2 movers and a truck" },
              { value: "Packing and unpacking help" },
              { value: "Furniture wrapping and protection" },
              { value: "WINZ quotes available" },
            ],
          }}
          graphic={{
            graphic_type: "youtube_video",
            youtube_video: {
              youtube_id: "WUmb5w8WuLw",
              play_label: "Watch a customer testimonial",
              preload: true,
              placeholder_image: {
                sizes: { large: truckPhoto.url },
                alt: truckPhoto.alt,
              },
            },
          }}
        />
        <RowSection
          title="Move Masters moving services"
          description={serviceDescription}
          ctaGroup={{
            cta: { title: "Get a free moving quote", url: "/get-free-quote" },
            cta_type: "contained",
          }}
        />
        <GoogleReviewsCarousel data={googleReviews.reviews} />
        <AreasCovered />
      </main>
      <Footer />
    </>
  );
}

import Header from "@/Components/UI/Header/Header";
import FormSection from "@/Components/UI/Layout/Sections/FormSection/FormSection";
import RowSection from "@/Components/UI/Layout/Sections/RowSection/RowSection";
import Footer from "@/Components/UI/Footer/Footer";
import GoogleReviewsCarousel from "@/Components/UI/GoogleReviews/GoogleReviewsCarousel";
import googleReviews from "@/data/google-reviews.json";
import { siteName, sitePhone } from "@/utils/siteInfo.mjs";

const description =
  "Move Masters helps households and businesses move around Hamilton and across New Zealand. Get a free quote for your move.";

const truckPhoto = {
  url: "/move-masters-moving-truck.png",
  alt: "A Move Masters mover loading a truck",
  width: 1024,
  height: 575,
};

export const metadata = {
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteName} Hamilton`,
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
          title={<>Hamilton movers.<span>New Zealand wide.</span></>}
          description="From a single item to a full house or office, Move Masters handles the heavy lifting."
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
      </main>
      <Footer />
    </>
  );
}

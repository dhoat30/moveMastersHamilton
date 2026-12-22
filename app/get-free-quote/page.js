import Header from "@/Components/UI/Header/Header";
import Footer from "@/Components/UI/Footer/Footer";
import GetQuoteForm from "@/Components/UI/Forms/GetQuoteForm";
import BreadcrumbHero from "@/Components/UI/Hero/BreadcrumbHero";
import { siteName } from "@/utils/siteInfo.mjs";

const title = "Get a free moving quote";
const description =
  "Share your pickup and delivery details so Move Masters can put together your quote.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/get-free-quote" },
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    siteName,
    url: "/get-free-quote",
    type: "website",
    locale: "en_NZ",
  },
};

export default function QuotePage() {
  return (
    <>
      <Header />
      <main>
        <BreadcrumbHero title={title} description={description} />
        <section className="container max-width-sm mt-32 mb-32">
          <GetQuoteForm hideTitle />
        </section>
      </main>
      <Footer />
    </>
  );
}

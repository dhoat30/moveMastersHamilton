import Header from "@/Components/UI/Header/Header";
import Footer from "@/Components/UI/Footer/Footer";
import ThankYou from "@/Components/UI/ThankYou/ThankYou";

export const metadata = {
  title: "Thanks for your quote request",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main>
        <ThankYou />
      </main>
      <Footer />
    </>
  );
}

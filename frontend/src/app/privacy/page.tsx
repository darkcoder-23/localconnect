import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-5 py-16 text-slate-800">
        <h1 className="text-4xl font-bold text-home-blue">Privacy policy</h1>
        <p className="mt-5 leading-7">This policy describes how search information is used in the LocalConnect preview.</p>

        <h2 className="mt-9 text-2xl font-semibold">Searching LocalConnect</h2>
        <p className="mt-3 leading-7">You can browse the directory without creating an account. When you submit a search, the location, service category, accommodation type, or budget you enter becomes part of the results page address. A city, locality, or PIN code is sufficient for the location field.</p>

        <h2 className="mt-9 text-2xl font-semibold">Browser history and shared links</h2>
        <p className="mt-3 leading-7">Your browser may keep search addresses in its history. Anyone you share a results link with can read the search values in that link. You can remove the query from the address before sharing or clear the page from your browser history.</p>

        <h2 className="mt-9 text-2xl font-semibold">Demo profiles and contact details</h2>
        <p className="mt-3 leading-7">The example requests on the homepage illustrate how the directory works. The phone number, address, email, and social handles marked as demo in the footer are placeholders. A monitored contact for privacy questions will be needed when the service launches.</p>
      </main>
      <Footer />
    </>
  );
}

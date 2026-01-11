import { Header, Footer } from "@/components/layout";

export const metadata = {
  title: "About | DanO CRE",
  description: "Learn about DanO CRE and our commercial real estate expertise.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h1 className="font-heading text-4xl md:text-5xl font-light mb-8">
              About
            </h1>
            <div className="max-w-3xl">
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                About page content coming soon.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

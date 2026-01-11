import { Header, Footer } from "@/components/layout";

export const metadata = {
  title: "Properties | DanO CRE",
  description: "Browse our commercial real estate listings - office, retail, industrial, and investment properties.",
};

export default function PropertiesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h1 className="font-heading text-4xl md:text-5xl font-light mb-12">
              Properties
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Property listings will be populated here */}
              <p className="font-body text-lg text-gray-600 col-span-full">
                Property listings coming soon.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

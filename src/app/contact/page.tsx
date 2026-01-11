import { Header, Footer } from "@/components/layout";

export const metadata = {
  title: "Contact | DanO CRE",
  description: "Get in touch with DanO CRE for your commercial real estate needs.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h1 className="font-heading text-4xl md:text-5xl font-light mb-12">
              Contact
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <p className="font-body text-lg text-gray-600 leading-relaxed">
                  Contact form coming soon.
                </p>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="font-heading text-xl font-medium mb-6">
                  Get in Touch
                </h2>
                <div className="space-y-4 font-body text-gray-600">
                  <p>
                    <strong className="text-black">Email:</strong>
                    <br />
                    info@danocre.com
                  </p>
                  <p>
                    <strong className="text-black">Phone:</strong>
                    <br />
                    (503) 555-1234
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

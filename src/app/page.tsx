import { Header, Footer } from "@/components/layout";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[600px] bg-gray-light flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 text-center px-6">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-white max-w-4xl mx-auto leading-tight">
              Commercial Real Estate
              <br />
              <span className="font-medium">Done Right</span>
            </h1>
          </div>
          {/* Placeholder for hero image */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-400 to-gray-600" />
        </section>

        {/* Statement Section */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl md:text-4xl font-light leading-relaxed">
                DanO CRE provides expert commercial real estate services for
                businesses seeking the perfect space to grow and thrive.
              </h2>
              <p className="mt-8 font-body text-lg text-gray-600 leading-relaxed">
                With deep market knowledge and a commitment to client success,
                we navigate the complexities of commercial real estate to
                deliver results that matter.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Properties Section */}
        <section className="py-24 lg:py-32 bg-gray-light/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-heading text-2xl md:text-3xl font-medium mb-12">
              Featured Properties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Property Card Placeholder */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="group">
                  <div className="aspect-[4/3] bg-gray-300 mb-4" />
                  <h3 className="font-heading text-lg font-medium">
                    Property Title {i}
                  </h3>
                  <p className="font-body text-sm text-gray-600 mt-1">
                    Address, City, State
                  </p>
                  <p className="font-body text-sm text-gray-600">
                    Office • 5,000 SF
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import { Header, Footer } from "@/components/layout";

interface PropertyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PropertyPageProps) {
  const { slug } = await params;
  return {
    title: `${slug} | DanO CRE`,
    description: "View property details",
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h1 className="font-heading text-4xl md:text-5xl font-light mb-8">
              Property: {slug}
            </h1>
            <div className="max-w-3xl">
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                Property detail page coming soon.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

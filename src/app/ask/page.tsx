import { Header, Footer } from "@/components/layout";

export const metadata = {
  title: "Ask a Question | DanO CRE",
  description: "Have a question about commercial real estate? Ask us anything.",
};

export default function AskPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl md:text-5xl font-light mb-8">
                Ask a Question
              </h1>
              <p className="font-body text-lg text-gray-600 leading-relaxed mb-12">
                Have a question about commercial real estate? We&apos;re here to help.
              </p>

              {/* Question Form Placeholder */}
              <p className="font-body text-lg text-gray-600">
                Question form coming soon.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

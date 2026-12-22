import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/x/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** CXO audit R21: a plain "Page not found" with a way home, instead of the framework default. */
export default function NotFound() {
  return (
    <section className="py-28 md:py-40">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.02em]">Page not found</h1>
          <p className="mt-4 text-[17px] text-ink-soft">This page does not exist or has moved.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Go to the home page</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

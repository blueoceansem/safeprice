import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Inside } from "@/components/landing/Inside";
import { Pains } from "@/components/landing/Pains";
import { Signup } from "@/components/landing/Signup";
import { Simulator } from "@/components/landing/Simulator";
import { Solution } from "@/components/landing/Solution";

const title = "Safe Price · Gestão de preços que assegura a sua margem";
const description =
  "O Safe Price monitora cada produto e te avisa quando o custo ou o imposto muda, antes de você perder dinheiro. Teste até 14 dias grátis.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Pains />
        <Solution />
        <Inside />
        <Simulator />
        <Signup />
      </main>
      <Footer />
    </div>
  );
}

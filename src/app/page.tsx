import { About } from "@/components/home/about";
import { Events } from "@/components/home/events";
import { Hero } from "@/components/home/hero";
import { Membership } from "@/components/home/membership";
import { Network } from "@/components/home/network";
import { Newsletter } from "@/components/home/newsletter";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Membership />
        <Network />
        <Events />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

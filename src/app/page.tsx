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
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Network />
        <Events />
        <Membership />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

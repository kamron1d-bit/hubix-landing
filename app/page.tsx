import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Demo } from "@/components/Demo";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Demo />
      </main>
    </>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Car from "@/components/Car";
import House from "@/components/House";
import Commission from "@/components/Commission";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Journey />
      <Car />
      <House />
      <Commission />
    </main>
  );
}
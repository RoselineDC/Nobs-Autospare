
import Hero from "@/components/home/Hero";
import PartsCategories from "@/components/home/PartsCategories";
import VehicleSelect from "@/components/home/VehicleSelect";

export default function Home() {
  return (
    <main>
      <Hero />
      <VehicleSelect />
      <PartsCategories />
    </main>
  );
}

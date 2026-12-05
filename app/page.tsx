import Image from "next/image";
import First_componet from "@/app/home_page/components/first_componet"
import Cards from "@/app/home_page/components/card"

export default function Home() {
  return (
    <div>
      <First_componet />
      <Cards />
    </div>
  );
}

import Image from "next/image";
import Hero from "@/components/Hero";
import Message from "@/components/Message";
import Carousel from "@/components/Carousel";
import Memories from "@/components/Memories";
import Card from "@/components/Card";
import CardSection from "@/components/CardSection";
import FinalMessage from "@/components/FinalMessage";

export default function Home() {
  return (
    <div  className=" overflow-x-hidden bg-cover bg-center w-full h-200" style={{backgroundImage: `url(/familie.jpg)`,
         }}>
          
      <Hero />
      <Message
  text="Frate, îți doresc o zi plină de zâmbete, bucurii și momente pe care să le ții minte mereu. Ești cel mai tare și meriți tot ce e mai bun! ❤️"
  author="Cu drag, Fratele Tau"
/>  
         <Carousel></Carousel>
         <Memories></Memories>
          <CardSection></CardSection>
          <FinalMessage></FinalMessage>

    </div>
  );
}

'use client';

import ContainerSection from "@/components/contanerSection";
import Upload from "@/components/uploadSection";

export default function Home() {
  return (
    <div className="flex justify-content-center flex-col" style={{backgroundImage: ""}}>
      <Upload/>
      <ContainerSection/>
    </div>
  );
}

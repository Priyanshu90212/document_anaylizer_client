import React from 'react'
import { GrDocument } from 'react-icons/gr';
const ContainerSection = () => {
  return (
    <main className="w-[60%] mx-auto mt-8">
      <div className=" flex h-[80vh] mt-5 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary-dark bg-primary-muted/10 transition-all duration-300 hover:border-primary hover:bg-primary-muted/20">
        <GrDocument/>         
         <h1>Document Anaylize Here</h1>
      </div>
    </main>
)
}

export default ContainerSection;
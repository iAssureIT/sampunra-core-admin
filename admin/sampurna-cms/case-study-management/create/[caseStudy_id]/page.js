"use client";
import React from "react";
import { useParams } from 'next/navigation'
import CreateCaseStudy from "@/widgets/CaseStudy/CreateCaseStudy.js";

const UpdateCaseStudy = (params) => {
   const {caseStudy_id} = useParams(); // Get the product ID from the URL
   return (
      <div className="">
         <CreateCaseStudy  caseStudy_id={caseStudy_id ? caseStudy_id : params.caseStudy_id} />
      </div>
   );
};

export default UpdateCaseStudy;

// import React from "react";
// import CreateCaseStudy from "@/widgets/CaseStudy/CreateCaseStudy.js";

// export default async function CaseStudyPage({params}) {

//     const slug = (await params).pageurl
//     console.log("slug",slug)    
  
//     return (
//          <CreateCaseStudy page_id={slug}/>        
//     );
// }
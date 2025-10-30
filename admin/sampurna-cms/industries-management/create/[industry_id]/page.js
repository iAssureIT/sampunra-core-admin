"use client";
import React from "react";
import { useParams } from 'next/navigation'

import CreateIndustry from "@/widgets/IndustriesManagement/CreateIndustry";

const UpdateCaseStudy = (params) => {
   const {industry_id} = useParams(); // Get the product ID from the URL
   return (
      <div className="">
         <CreateIndustry  industry_id={industry_id ? industry_id : params.industry_id} />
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
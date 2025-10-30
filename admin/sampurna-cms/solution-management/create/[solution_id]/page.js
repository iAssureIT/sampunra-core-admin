"use client";
import React from "react";
import { useParams } from 'next/navigation'

import CreateSolution from "@/widgets/SolutionsManagement/CreateSolutions";


const UpdateCaseStudy = (params) => {
   const {solution_id} = useParams(); // Get the product ID from the URL
   return (
      <div className="">
         <CreateSolution  solution_id={solution_id ? solution_id : params.solution_id} />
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
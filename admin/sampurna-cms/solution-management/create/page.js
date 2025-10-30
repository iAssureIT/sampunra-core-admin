import React from "react";

import CreateSolution from "@/widgets/SolutionsManagement/CreateSolutions";

export default async function SolutionPage({params}) {

    const slug = (await params).pageurl
    console.log("slug",slug)    
  
    return (
         <CreateSolution page_id={slug}/>        
    );
}
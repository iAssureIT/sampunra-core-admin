import React from "react";

import CreateIndustry from "@/widgets/IndustriesManagement/CreateIndustry";

export default async function CaseStudyPage({params}) {

    const slug = (await params).pageurl
    console.log("slug",slug)    
  
    return (
         <CreateIndustry page_id={slug}/>        
    );
}
import React from "react";
import CreateCaseStudy from "@/widgets/CaseStudy/CreateCaseStudy.js";

export default async function CaseStudyPage({params}) {

    const slug = (await params).pageurl
    console.log("slug",slug)    
  
    return (
         <CreateCaseStudy page_id={slug}/>        
    );
}
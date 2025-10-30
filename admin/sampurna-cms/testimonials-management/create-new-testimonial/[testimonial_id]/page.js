"use client";
import React from "react";
import { useParams } from "next/navigation";
import CreateTestimonial from "@/widgets/TestimonialsManagement/AddTestimonial";

const UpdateTestimonial = (params) => {
  const { testimonial_id } = useParams(); // Get the product ID from the URL
  return (
    <div className="">
      <CreateTestimonial
        testimonial_id={testimonial_id ? testimonial_id : params.testimonial_id}
      />
    </div>
  );
};

export default UpdateTestimonial;

// import React from "react";
// import CreateCaseStudy from "@/widgets/CaseStudy/CreateCaseStudy.js";

// export default async function CaseStudyPage({params}) {

//     const slug = (await params).pageurl
//     console.log("slug",slug)

//     return (
//          <CreateCaseStudy page_id={slug}/>
//     );
// }

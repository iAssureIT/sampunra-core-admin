import React from "react";
import CreateTestimonial from "@/widgets/TestimonialsManagement/AddTestimonial.js";

export default async function CaseStudyPage({ params }) {
  const slug = (await params).pageurl;
  console.log("slug", slug);

  return <CreateTestimonial page_id={slug} />;
}

import React from "react";
import TestimonialViewPage from "@/widgets/TestimonialsManagement/TestimonialView.js";

export default async function TestimonialView({ params }) {
  const page_id = (await params).page_id;
  console.log("params", params);

  return <TestimonialViewPage page_id={page_id} />;
}

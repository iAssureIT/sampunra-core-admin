"use client";
import React from "react";
import dynamic from "next/dynamic";
// import CreateFAQ from "@/widgets/Faq Management/Createfaq.jsx";

const CreateFAQComponent = dynamic(
  () => import("@/widgets/Faq Management/Createfaq.jsx"),
  {
    ssr: false,
  }
);
const page = () => {
  return (
    <div className="bg-white border rounded-md">
      <CreateFAQComponent />
    </div>
  );
};
export default page;

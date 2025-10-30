"use client";
import React from "react";
import { useParams } from 'next/navigation'
// import ProductView from "@/widgets/ProductManagement/productView.js";
import CourseView from "@/widgets/CourseManagement/courseView";
const page = (params) => {

   return (
      <div className="">
         <CourseView  productId={params._id} />
      </div>
   );
};

export default page;
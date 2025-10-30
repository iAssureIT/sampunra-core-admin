"use client";
import React from "react";
import { useParams } from 'next/navigation'
import ProductView from "@/widgets/ProductManagement/productView.js";

const page = (params) => {

   return (
      <div className="">
         <ProductView  productId={params._id} />
      </div>
   );
};

export default page;
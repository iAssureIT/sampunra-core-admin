
"use client";
import React from "react";
import { useParams } from 'next/navigation'
import UpdateOrganization from "@/widgets/OrganizationManagement/UpdateOrganization.js";

const UpdateProd = (params) => {
   const {o_id} = useParams(); // Get the product ID from the URL
   console.log("pid from updatp",o_id);

   return (
      <div className="p-5 ">
         <UpdateOrganization  oid={o_id} />
      </div>
   );
};

export default UpdateProd;

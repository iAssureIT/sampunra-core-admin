"use client";
import React from "react";
import { useParams } from 'next/navigation'
import OrganizationView from "@/widgets/OrganizationManagement/OrganizationProfile.js";

const ViewProd = (params) => {
   const {oid} = useParams(); //  to Get the product ID from the URL there is only 
                              // one condition always folder name is same to useparams storing variable 
   console.log("oid from prodView",oid);

   return (
      <div className="p-5">
         <OrganizationView  o_id={oid} />
      </div>
   );
};

export default ViewProd;

"use client";
import React from "react";
import { useParams } from 'next/navigation'
//import CreateBlog from "@/widgets/BlogManagement/CreateBlog";
import CreateEvent from "@/widgets/EventManagement/CreateEvent/CreateEvent";
const UpdateBlog = (params) => {
   const {event_id } = useParams(); // Get the product ID from the URL

   return (
      <div className="">
         <CreateEvent  event_id={event_id ? event_id : params.event_id} />
      </div>
   );
};

export default UpdateBlog;


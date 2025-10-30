"use client";
import React from "react";
import { useParams } from 'next/navigation'
import CreateBlog from "@/widgets/BlogManagement/CreateBlog";

const UpdateBlog = (params) => {
   const {blog_id } = useParams(); // Get the product ID from the URL
   return (
      <div className="">
         <CreateBlog  blog_id={blog_id ? blog_id : params.blog_id} />
      </div>
   );
};

export default UpdateBlog;
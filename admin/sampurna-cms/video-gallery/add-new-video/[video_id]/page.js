"use client";

import React, { useState } from "react";
import { useParams } from 'next/navigation';
import AddVideoForm from "@/widgets/VideoGallery/AddNewVideo.js";

export default function AddNewVideo() {

  const {video_id} = useParams();
    console.log('video_id from url from app ==>',video_id);
  return (
        <section className="w-full p-5">
          <AddVideoForm video_id={video_id} />
        </section>
  );
}

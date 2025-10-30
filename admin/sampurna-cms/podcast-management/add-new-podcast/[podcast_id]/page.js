"use client";

import React, { useState } from "react";
import { useParams } from 'next/navigation';
import AddPodcast from "@/widgets/PodcastManagement/AddNewPodcast.js";

export default function AddNewVideo() {

  const {podcast_id} = useParams();
    console.log('video_id from url from app ==>',podcast_id);
  return (
        <section className="w-full p-5">
          <AddPodcast podcast_id={podcast_id} />
        </section>
  );
}

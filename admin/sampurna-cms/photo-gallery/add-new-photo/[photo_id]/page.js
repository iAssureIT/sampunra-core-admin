"use client";

import React, { useState } from "react";
import { useParams } from 'next/navigation';
import PhotoForm from "@/widgets/PhotoGallery/PhotoForm/PhotoForm";

export default function AddNewPhoto() {

  const {photo_id} = useParams();
    console.log('photo_id from url from app ==>',photo_id);
  return (
        <section className="w-full p-5">
          <PhotoForm photo_id={photo_id} />
        </section>
  );
}

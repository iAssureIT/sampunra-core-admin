"use client";
import React from "react";
import PhotoDetails from "@/widgets/PhotoGallery/PhotoDetails/PhotoDetails";

export default function LocationPage({ params }) {
  //console.log("params", params.company_id);
  return (
    <section
      className="items-center m-10"
      id="PhotoGalleryPage"
    >
      <div className={"w-full"}>
        <div className="block mt-10 mb-10 text-2xl font-medium text-center md:text-left text-light-green sm:text-2xl lg:text-3xl xxl:text-4xls lg:leading-tight">
        Photo Details
        </div>
      </div>

      <div
        className={
          "w-full mx-auto shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] bg-white rounded"
        }
      >
        <PhotoDetails photo_id={params.photo_id} />
      </div>
    </section>
  );
}

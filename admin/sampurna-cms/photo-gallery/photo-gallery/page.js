import React from "react";
import PhotoGallery from "@/widgets/PhotoGallery/PhotoGallery";

const PhotoGalleryPage = () => {

  const content_Classes = {
    blockTitle: " Our Gallery-",
    classForblockTitle:
      " text-regularTextBlue w-full p-2 font-normal text-2xl md:text-3xl lg:text-4xl xl:text-4xl xl:py-14 py-10 ",
    classForNoOfCards:
      "mb-7 max-w-8xl text-center justify-evenly grid grid-cols-1 md:grid-cols-2 gap-x-2 lg:gap-x-2 lg:grid-cols-4 xl:grid-cols-4 xl:gap-x-2",
    classForCards: "p-3 bg-white rounded-md h-full ",
    classForCardTitle:
      "text-sky-500 text-center font-bold text-xl md:text-xl lg:text-2xl p-3",
    classForCardImage: "w-full rounded-md",
    onlyBgImage: false,
    showChangeButtons: true,
    autoSlide: false,
    sectionCss:""
  };

  return (
    <section className="w-full p-5 ">
      {/* <PhotoGallery type="all" inputData1={content_Classes} /> */}
      <PhotoGallery  />
    </section>
  );
};

export default PhotoGalleryPage;

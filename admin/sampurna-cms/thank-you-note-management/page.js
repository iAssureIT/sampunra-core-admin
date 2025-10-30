import React from "react";
import ThankYouNotesBlocks from "@/widgets/ThankYouNotes/ThankYouNotes";
const page = () => {
  return (
    <div className="py-5  bg-white">
      <div className="w-full h-auto pb-5 px-5 border-b border-gray-500 text-xl font-bold text-gray-800">
        <span className="">Thank You Notes</span>
      </div>
      <ThankYouNotesBlocks />
      {/* <ComingSoon image="/images/generic/coming-soon2.gif" /> */}
    </div>
  );
};

export default page;

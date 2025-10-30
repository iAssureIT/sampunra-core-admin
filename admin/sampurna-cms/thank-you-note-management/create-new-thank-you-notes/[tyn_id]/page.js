import React from "react";
import ThankYouNotesForm from "@/widgets/ThankYouNotes/ThankYouNotes-form";
const page = (params) => {
  console.log(params);
  return (
    <div className="">
      <ThankYouNotesForm tyn_id={params.tyn_id} />
      {/* <ComingSoon image="/images/generic/coming-soon2.gif" /> */}
    </div>
  );
};

export default page;

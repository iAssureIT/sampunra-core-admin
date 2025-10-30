import React from "react";
import AddPolicy from "@/widgets/PolicyManagement/AddPolicy";

const page = (params) => {
  return (
    <div className="">
      <AddPolicy policy_id={params._id}/>
    </div>
  );
};

export default page;
import React from "react";
import ViewUser from '@/widgets/PlainUserManagement/ViewUser.js'

const page = (params) => {
  return (
    <div className="">
      <ViewUser  userId={params._id}/>
    </div>
  );
};

export default page;
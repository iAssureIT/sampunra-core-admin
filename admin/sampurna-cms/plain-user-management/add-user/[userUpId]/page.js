import React from "react";
import AddUser from '@/widgets/PlainUserManagement/AddUser.js'

const page = (params) => {
  return (
    <div className="">
      <AddUser userUpId={params._id}/>
    </div>
  );
};

export default page;
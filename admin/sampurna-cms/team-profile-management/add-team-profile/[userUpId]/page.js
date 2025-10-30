import React from "react";
// import AddUser from '@/widgets/PlainUserManagement/AddUser.js'
import AddTeamMember from "@/widgets/TeamProfileManagement/AddTeamMember";
const page = (params) => {
  return (
    <div className="">
      <AddTeamMember userUpId={params._id}/>
    </div>
  );
};

export default page;
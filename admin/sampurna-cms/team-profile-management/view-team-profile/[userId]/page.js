import React from "react";
// import ViewUser from '@/widgets/PlainUserManagement/ViewUser.js'
import ViewTeamMember from "@/widgets/TeamProfileManagement/ViewTeamMember";
const page = (params) => {
  return (
    <div className="">
      <ViewTeamMember  userId={params._id}/>
    </div>
  );
};

export default page;
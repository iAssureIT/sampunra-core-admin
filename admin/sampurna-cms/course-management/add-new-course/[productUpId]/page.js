import React from "react";
import AddCourse from "@/widgets/CourseManagement/addCourse";

const page = (params) => {
  return (
    <div className="">
      <AddCourse productUpId={params._id}/>
    </div>
  );
};

export default page;
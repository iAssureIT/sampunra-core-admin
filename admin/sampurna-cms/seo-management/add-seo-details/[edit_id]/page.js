// import React from "react";
// import UpdateData from "@/widgets/SeoManagement/UpdateData.js";
// const page = (props) => {
//   console.log("params",props.params.edit_id)
//   const editId=props.params.edit_id
//   return (
//     <div className="">
//       <UpdateData editId={editId}/>
//     </div>
//   );
// };

// export default page;

import React from "react";
import AddSeoData from "@/widgets/SeoManagement/AddSeoData";

export default async function page({params}) {

  const slug = (await params).edit_id
  console.log("slug",slug)
//   const editId=props.params.edit_id
  return (
    <div className="">
      <AddSeoData editId={slug}/>
    </div>
  );
};


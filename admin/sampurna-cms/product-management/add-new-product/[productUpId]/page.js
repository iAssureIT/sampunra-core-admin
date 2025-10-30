import React from "react";
import AddProduct from "@/widgets/ProductManagement/addProduct.js";


const page = (params) => {
  return (
    <div className="">
      <AddProduct productUpId={params._id}/>
    </div>
  );
};

export default page;
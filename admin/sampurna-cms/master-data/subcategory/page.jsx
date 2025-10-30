"use client";
import React, { useState } from "react";
import TwoFieldComponent from "@/widgets/masterData/twoFieldComponent/TwoFieldComponent";

const createInputObj = (label) => {
  const lowercaseLabel = label.toLowerCase();
  return {
    fieldlabel: label,
    insertAPI: "/api/" + lowercaseLabel + "/post",
    getListAPI: "/api/" + lowercaseLabel + "/get",
    editAPI: "/api/" + lowercaseLabel + "/put",
    deleteAPI: "/api/" + lowercaseLabel + "/delete",
    showImg: true,
  };
};

const Page = ({ modalComponent }) => {
  const oneFieldInputObj = createInputObj("Category");
  const fieldlabel = "Subcategory";
  const lowercaseFieldlabel = fieldlabel.toLowerCase();
  const twoFieldInputObj = {
    fieldlabel: fieldlabel,
    insertAPI: "/api/" + lowercaseFieldlabel + "/post",
    editAPI: "/api/" + lowercaseFieldlabel + "/put",
    deleteAPI: "/api/" + lowercaseFieldlabel + "/delete",
    getListAPI: "/api/" + lowercaseFieldlabel + "/get",
    editDdListAPI: "/api/" + lowercaseFieldlabel + "/patch",
    showImg: true,
  };

  return (
    <div>
      <TwoFieldComponent
        oneField={oneFieldInputObj}
        oneFieldLable="Category"
        twoFieldLable="Subcategory"
        twoField={twoFieldInputObj}
        modalComponent={modalComponent}
      />
    </div>
  );
};

export default Page;

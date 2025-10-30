"use client";

import { useState, useEffect } from "react";
import OneFieldComponent from "@/widgets/masterData/oneFieldComponent/OneFieldComponentNew";

const Page = ({ modalComponent }) => {
  const [openModal, setOpenModal] = useState(true);
  return (
    
      <OneFieldComponent
        fieldLabel="Complex"
        // editURL='/user/master-data/department/'
        modalComponent={modalComponent}
        fieldimage={false}
        openModal={openModal}
        setOpenModal={setOpenModal}
      />
  );
};

export default Page;

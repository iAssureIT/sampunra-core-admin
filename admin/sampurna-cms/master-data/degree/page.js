"use client";

import { useState, useEffect } from "react";
import OneFieldComponent from "@/widgets/masterData/oneFieldComponent/OneFieldComponentNew";

const Page = () => {
  const [openModal, setOpenModal] = useState(true);

  return (
    <div>
      <OneFieldComponent
        fieldLabel="Degree"
        // editURL='/admin/master-data/department/'
        fieldimage={false}
        openModal={openModal}
        setOpenModal={setOpenModal}
      />      
    </div>
  );
};

export default Page;

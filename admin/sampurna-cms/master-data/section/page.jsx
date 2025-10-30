"use client";

import { useState, useEffect } from "react";
import OneFieldComponent from "@/widgets/masterData/oneFieldComponent/OneFieldComponentNew";

const Page = ({ modalComponent }) => {
  const [openModal, setOpenModal] = useState(true);

  return (
    <div>
      <OneFieldComponent
        fieldLabel="Section"
        // editURL='/user/master-data/department/'
        modalComponent={modalComponent}
        fieldimage={false}
        openModal={openModal}
        setOpenModal={setOpenModal}
      />
    </div>
  );
};

export default Page;

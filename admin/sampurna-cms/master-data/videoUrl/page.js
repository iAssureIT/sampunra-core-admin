"use client";

import { useState, useEffect } from "react";
import OneFieldComponent from "@/widgets/masterData/oneFieldComponent/OneFieldComponent";

const Page = () => {
  const [openModal, setOpenModal] = useState(true);

  return (
    <div>
      <OneFieldComponent
        fieldLabel="VideoUrl"
        // editURL='/user/master-data/department/'
        fieldimage={true}
        openModal={openModal}
        setOpenModal={setOpenModal}
      />
    </div>
  );
};

export default Page;

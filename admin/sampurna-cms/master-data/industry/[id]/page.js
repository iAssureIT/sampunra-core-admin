"use client";

import { useState, useEffect } from "react";
import OneFieldComponent from "@/widgets/masterData/oneFieldComponent/OneFieldComponentNew";

const Page = ({ modalComponent }) => {
  const [openModal, setOpenModal] = useState(true);
  return (
    <OneFieldComponent
      fieldLabel='Industry'
      // editURL='/user/master-data/department/'
      fieldimage={false}
      openModal={openModal}
      setOpenModal={setOpenModal}
    />
  );
};

export default Page;

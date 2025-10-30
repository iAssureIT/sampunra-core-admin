'use client';

import { useState, useEffect } from 'react';
import OneFieldComponent from '@/widgets/masterData/oneFieldComponent/OneFieldComponent';

const Page = () => {
    const [openModal,setOpenModal] = useState(true);

    return (
        <div>
            <OneFieldComponent 
                fieldLabel='Activity' 
                // editURL='/admin/master-data/department/' 
                fieldimage= {false}
                openModal={openModal} 
                setOpenModal={setOpenModal}
            />
        </div>
    );
};

export default Page;

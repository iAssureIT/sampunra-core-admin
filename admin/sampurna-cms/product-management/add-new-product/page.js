// import React from 'react';
// import AddProduct from '@/widgets/ProductManagement/AddProduct.js';


// const page = () => {
//     return (
//       <div className="">
//         <AddProduct />
//       </div>
//     );
//   };
  
//   export default page;
// product-management/add-new-product/page.js
import React from 'react';
import AddProduct from '@/widgets/ProductManagement/addProduct.js'; // Adjusted path, remove '.js'

const page = () => {
  return (
    <div className="">
      <AddProduct />
    </div>
  );
};

export default page;

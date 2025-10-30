import React from "react";
import Dashboard from "@/widgets/dashboardManagement/dashboard";

const Dashboardpage = () => {
  return (
    <div>
      <Dashboard
        title="Sampurna CMS Dashboard"
        showBlogs={false}
        showProducts={false}
        showUsers={true}
        showPhotos={false}
        showGraph={false}
        userButton="Manage"
        userButtonURL="/admin/user-management"
        productsButton="Add"
        productsButtonURL="/admin/product-management/add-new-product"
        photoButton="Add"
        photoButtonURL="/admin/photo/add-new-photo"
        ArticleButton="Create"
        ArticleButtonURL="/admin/news/create-new-article"
      />
    </div>
  );
};

export default Dashboardpage;

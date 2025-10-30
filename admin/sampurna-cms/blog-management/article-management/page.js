import React from "react";
import Dashboard from "@/widgets/dashboardManagement/dashboard";

const ArticleManagement = () => {
  return (
    <div>
      <Dashboard  
        title         ="Article Management" 
        showBlogs     ={true}
        showProducts  ={false}
        showUsers     ={false}
        showPhotos    ={false}
        showGraph     ={false}
        ArticleButton     ="Create"
        ArticleButtonURL  ="/admin/blogs/create-new-article"
      />
    </div>
  );
};

export default ArticleManagement;
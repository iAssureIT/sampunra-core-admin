import React from "react";
import Dashboard from "@/widgets/dashboardManagement/dashboard";

const PhotoManagement = () => {
  return (
    <div>
      <Dashboard  
        title         ="Photo Management" 
        showBlogs     ={false}
        showProducts  ={false}
        photoButton    ="Add"
        photoButtonURL ="/user/photo/add-new-photo"
        showUsers     ={false}
        showPhotos    ={true}
        showGraph     ={false}
      />
    </div>
  );
};

export default PhotoManagement;
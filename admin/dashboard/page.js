import React from "react";
import Dashboard from "@/widgets/dashboardManagement/dashboard";
import axios from "axios";

const Dashboardpage = () => {
  return (
    <div>
      <Dashboard
        title="Admin Dashboard"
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


export async function generateMetadata({ params }, parent) {
  try {
    // const apiUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const apiUrl = process.env.NEXT_PUBLIC_BASE_URL
    var url = '/admin/dashboard'
    const encodedURL = encodeURIComponent(url);
    const request = await axios.get(apiUrl + '/api/seodetails/get/url/' + encodedURL);

    const metaData = request.data;
    // console.log("generateMetadata metaData", metaData);

    return {
      title: {
        absolute: metaData?.metaTagTitle || "iAssure International Technologies Pvt. Ltd.",
      },
      description: metaData?.metaDescription || "iAssure International Technologies Pvt Ltd is a Pune, India based IT Services & Product Development company.",
      alternates: {
        canonical: metaData?.canonicalUrl,
      },
      keywords: metaData?.keywords,
    };
  } catch (error) {
    console.error('Error fetching metadata:', error);
  }
}
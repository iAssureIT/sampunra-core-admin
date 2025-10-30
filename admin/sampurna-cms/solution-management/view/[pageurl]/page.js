
import React from "react";
import IndustryViewPage from "@/widgets/IndustriesManagement/IndustryView";
import SolutionViewPage from "@/widgets/SolutionsManagement/SolutionView";

export default async function SolutionsViewPage({params}) {

    const slug = (await params).pageurl
    console.log("params", params)
    console.log("slug",slug)    
  
    return (
         <SolutionViewPage page_id={slug}/>        
    );

}
{/* PB added metaData */ }
// export async function generateMetadata({ params }, parent) {
//     try {
//         const apiUrl = process.env.BASEURL;
//         var url = '/case-study/'+params.pageurl
//         const encodedURL = encodeURIComponent(url);
//         const request = await axios.get(apiUrl + '/api/seodetails/get/url/' + encodedURL);
        
//         const metaData = request.data;
//         // console.log("generateMetadata metaData", metaData);
    
//         return {
//             title: {
//             absolute: metaData?.metaTagTitle,
//             },
//             description: metaData?.metaDescription,
//             alternates: {
//             canonical: metaData?.canonicalUrl,
//             },
//             keywords: metaData?.keywords,
//         };
//         } catch (error) {
//         console.error('Error fetching metadata:', error);
//     }
// }
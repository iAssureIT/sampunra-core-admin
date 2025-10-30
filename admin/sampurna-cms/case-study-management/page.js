import React from "react";
import axios from "axios";
import Banner from '@/templates/BannerBlocks/Banner/Banner';
import PageContent from '@/content/5-CaseStudy';
import VideoBanner from "@/templates/BannerBlocks/VideoBanner/VideoBanner1";
import BgImgRightContent from "@/templates/ContentBlocks/BgImgRightContent/BgImgRightContent"
import CaseStudyList from "@/widgets/CaseStudy/CaseStudyList";
import TextCarousel from "@/templates/Carousel/TextCarousel/TextCarousel";
  const Page = () => {
  return (
    <div>
      <Banner PageContent={PageContent.contentBannerBlock} />

      {/* <CaseStudyList PageContent={PageContent.contentCaseStudyList} /> */}
{/* <Challenges /> */}
      <TextCarousel PageContent={PageContent.contentTextTestimonial} />
      <VideoBanner PageContent={PageContent.contentVideo} />
      <BgImgRightContent PageContent={PageContent.contentContactUs} />
    </div>
  );
};

{/* PB added metaData */ }
// export async function generateMetadata({ params }, parent) {
//   try {
//     const apiUrl = process.env.BASEURL;
//     var url = '/case-study'
//     const encodedURL = encodeURIComponent(url);
//     const request = await axios.get(apiUrl + '/api/seodetails/get/url/' + encodedURL);
//     const metaData = request.data;
//     return {
//       title: {
//         absolute: metaData?.metaTagTitle,
//       },
//       description: metaData?.metaDescription,
//       alternates: {
//         canonical: metaData?.canonicalUrl,
//       },
//       keywords: metaData?.keywords,
//     };
//   } catch (error) {
//     console.error('Error fetching metadata:', error);
//   }
// }
export default Page;

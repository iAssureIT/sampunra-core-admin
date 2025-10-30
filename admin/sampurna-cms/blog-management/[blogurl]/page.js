// "use client";
// import React from "react";
// import DetailedBlogPage from "@/widgets/BlogManagement/DetailedBlogPage";
// import { usePathname,useParams } from "next/navigation";

// export default function BlogPage() {
//     const params = useParams();
//     const pathname = usePathname();
//     const userExists = pathname.includes("/admin/sampurna-cms/");
//     const blogUrl = encodeURIComponent(params?.blogurl);

//    return (
//         <div className="bg-white border rounded-md">
//             <DetailedBlogPage 
//             // blogData={props.blogData} 
//             blogUrl={blogUrl}  userExists = {userExists? userExists :true} />
//         </div>
//     );
// }


"use client";
import React from "react";
import DetailedBlogPage from "@/widgets/BlogManagement/DetailedBlogPage";
import { usePathname } from "next/navigation";

export default function BlogPage( props) {
    const pathname = usePathname();
    const userExists = pathname.includes("/admin/");
//   const blogurl=encodeURIComponent(props.params.blogurl);
    const blogurl = encodeURIComponent(props?.params?.blogurl);
   return (
        <div className="bg-white border rounded-md">
            <DetailedBlogPage blogData={props.blogData} blogurl={blogurl}  userExists = {userExists? userExists :true}/>
        </div>
    );
}
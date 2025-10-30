"use client";
import React from "react";
import DetailedNewsPage from "@/widgets/NewsManagement/DetailedNewsPage";
import { usePathname, useParams } from "next/navigation";

export default function NewsPage( props) {
    const pathname = usePathname();
    const params = useParams();
    const userExists = pathname.includes("/admin/sampurna-cms/");
    const newsurl=encodeURIComponent(params?.newsurl);
    return (
        <div className="bg-white border rounded-md">
            <DetailedNewsPage blogData={props.blogData} newsurl={newsurl}  userExists = {userExists? userExists :true}/>
        </div>
    );
}

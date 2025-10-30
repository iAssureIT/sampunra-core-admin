"use client";
import React from "react";
import DetailedEventPage from "@/widgets/EventManagement/DetailedEventPage";
import { usePathname, useParams } from "next/navigation";

export default function EventPage(props) {
    const pathname = usePathname();
    const params = useParams();
    const userExists = pathname.includes("/admin/sampurna-cms/");
    const eventurl = encodeURIComponent(params?.eventurl);
    //   console.log("props",props);
    return (
        <div className="bg-white border rounded-md">
            <DetailedEventPage eventData={props.eventData} eventURL={eventurl} userExists={userExists ? userExists : true} />
        </div>
    );
}

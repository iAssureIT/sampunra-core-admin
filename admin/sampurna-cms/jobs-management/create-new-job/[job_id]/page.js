"use client";
import React from "react";
import { useParams } from 'next/navigation'
import CreateJob from "@/widgets/Job/CreateJob";

export default function EditJob( params) {
    const {job_id } = useParams();
    return (
        <div className="bg-white border rounded-md">
            <CreateJob   job_id={job_id ? job_id : params.job_id}/>
        </div>
    );
}
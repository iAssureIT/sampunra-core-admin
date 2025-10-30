"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import moment from "moment";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { FaSpinner } from "react-icons/fa";
import GenericTable from "@/widgets/GenericTable/FilterTable";
import { IoMdAdd } from "react-icons/io";
// import { getRolePermission } from '@/utils/rolePermission.js';

const JobList = () => {
  const [placeholder, setPlaceholder] = useState("Search by Job Title");

  const [joblist, setjoblist] = useState(null);

  const [filterData, setFilterData] = useState([]);
  const [runCount, setRunCount] = useState(0);

  const [tableData, setTableData] = useState([]);
  const [recsPerPage, setRecsPerPage] = useState(10);
  const [numOfPages, setNumOfPages] = useState([1]);
  const [pageNumber, setPageNumber] = useState(1);
  const [searchText, setSearchText] = useState("-");
  const [totalRecs, setTotalRecs] = useState("-");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [permission, setPermission] = useState({
    hasAccess: false,
    subModules: [],
  });
  const [jobTitle, setJobTitle] = useState("");
  const [jobCategory, setJobCategory] = useState("");
  const [experience, setExperience] = useState("");
  const [qualification, setQualification] = useState("");
  const [jobType, setJobType] = useState("");
  const [location, setLocation] = useState("");
  const [gender, setGender] = useState("");
  const router = useRouter();
  const params = useParams();

  const tableHeading = {
    jobTitle: "JOB TITLE",
    jobCategory: "Job Category",
    experience: "experience",
    qualification: "Qualification",
    jobType: "Job Type",
    location: "Location",
    gender: "Gender",
    actions: "Actions",
  };
  const tableObjects = {
    tableName: "Job Details",
    deleteMethod: "delete",
    getListMethod: "post",
    apiURL: "/api/jobs",
    editURL: "/admin/jobs/create-new-job/",
    searchApply: true,
    downloadApply: true,
    showButton: false,
    formURL: "/admin/jobs/create-new-job",
    buttonURL: "/admin/sampurna-cms/jobs-management/view/",
    formText: (
      <div className="flex">
        <IoMdAdd
          className="text-md mt-1 text-site bg-white"
          style={{ marginRight: "8px" }}
        />
        Add New Job
      </div>
    ),
    titleMsg: "Job Details",
  };

  const getData = async () => {
    var formValues = {
      searchText: searchText,
      recsPerPage: recsPerPage,
      pageNumber: pageNumber,
      jobTitle: jobTitle,
      jobCategory: jobCategory,
      experience: experience,
      qualification: qualification,
      jobType: jobType,
      location: location,
      gender: gender,
    };
    setFilterData(formValues);
    console.log("formValues", formValues);
    // console.log("searchText", searchText);
    try {
      const response = await axios.post("/api/jobs/post/list", formValues);
      console.log("response jobs", response.data);
      if (response.data.success) {
        console.log("response.data", response);
        setTotalRecs(response.data.totalRecs);
        setTableData(response.data.tableData);
      } else {
        Swal.fire({
          title: "Error",
          text: response.data.errorMsg,
          confirmButtonColor: "#4285f4",
        });
      }
    } catch (error) {
      console.error("Error fetching filtered data:", error);
    }
  };

  useEffect(() => {
    // const result = getRolePermission('/admin/jobs');
    // setPermission(result);
    getData();
  }, [
    jobTitle,
    jobCategory,
    experience,
    qualification,
    jobType,
    location,
    gender,
    pageNumber,
    recsPerPage,
    runCount,
    searchText,
  ]);

  useEffect(() => {
    axios
      .get("/api/jobs/get/list")
      .then((res) => {
        console.log("res", res);
        if (res?.data) {
          setjoblist(res?.data.jobList);
        }
      })
      .catch((error) => {
        Swal.fire("Data not found", error.message, "error");
      });
  }, []);
  const handleDelete = (event) => {
    const job_id = event.target.id;
    axios
      .delete("/api/jobs/delete-job/" + job_id)
      .then((res) => {
        Swal.fire("Job deleted Successfully");
        setTimeout(() => {
          window.location.reload();
        }, 3000);
      })
      .catch((error) => {
        Swal.fire("Data not deleted", error.message, "error");
      });
  };
  return (
    <section className="section">
      <div className="box border-2 rounded-md shadow-md min-h-screen">
        <div className="shadow lg:flex lg:justify-between">
          <h1 className="heading h-auto content-center">Jobs List</h1>
          {permission?.subModules?.create ? (
            <div className="my-2 px-10 lg:px-0 lg:me-10">
              <button
                className="formButtons"
                onClick={() => {
                  setLoading(true);
                  router.push("/admin/jobs/create-new-job");
                }}
              >
                {loading ? (
                  <FaSpinner className="animate-spin text-center text-white inline-flex mx-2" />
                ) : (
                  tableObjects.formText
                )}
              </button>
            </div>
          ) : null}
        </div>

        <div className="px-10 py-6">
          <GenericTable
            tableObjects={tableObjects ? tableObjects : {}}
            tableHeading={tableHeading}
            setRunCount={setRunCount}
            runCount={runCount}
            recsPerPage={recsPerPage}
            setRecsPerPage={setRecsPerPage}
            filterData={filterData}
            getData={getData}
            tableData={tableData}
            setTableData={setTableData}
            numOfPages={numOfPages}
            setNumOfPages={setNumOfPages}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            searchText={searchText}
            setSearchText={setSearchText}
            totalRecs={totalRecs}
            setTotalRecs={setTotalRecs}
            search={search}
            setSearch={setSearch}
            searchPlaceholder={placeholder}
            permission={permission}
          />
        </div>
      </div>
    </section>
  );
};
export default JobList;

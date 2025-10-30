"use client";
import React, { useEffect, useState } from "react";
import { Inter } from "next/font/google";
import axios from "axios";
import Image from "next/image";
import Sidebar from "@/components/common/frameworkLayout/sidebar/Sidebar1.js";
import Navbar from "@/components/common/frameworkLayout/header/Navbar";
import Logo from "@/components/common/frameworkLayout/logo/Logo";
import { useRouter } from "next/navigation";
import profileimg from "../../../public/images/generic/USERR.png";
import logoimgfull from "../../../public/images/specific/iAssureIT_Logo/iAssureIT_White_Logo.webp";
import logoimgsm from "../../../public/images/Fevicon/iAssureIT_Fevicon1.png";
import sidebarFooterimg from "../../../public/images/Footer-Background.webp";
import { MdMailOutline } from "react-icons/md";
import Footer from "@/components/common/frameworkLayout/Footer/Footer2.js";
import moment from "moment";
import { MdDashboard } from "react-icons/md";
import ls from "localstorage-slim";
import { BsBank, BsBoxes, BsClipboardDataFill } from "react-icons/bs";
import { GrOrganization } from "react-icons/gr";
import { TfiGallery } from "react-icons/tfi";
import Link from "next/link";
import {
  MdOutlineRateReview,
  MdSubscriptions,
  MdLogout,
  MdAddCall,
} from "react-icons/md";
import { FaBell, FaUser, FaRegBell, FaRegCircle } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { AiOutlineProduct } from "react-icons/ai";
import { CiMail } from "react-icons/ci";
import { PiUserCircleGearFill } from "react-icons/pi";
import { FaBlog, FaArrowRightLong, FaPhotoFilm } from "react-icons/fa6";

export default function RootLayout({ children }) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [approvalId, setApprovalId] = useState("");
  const currentYear = moment().year();
  const [userDetails, setUserDetails] = useState("");
  // const [userDetails, setUserDetails] = useState(ls.get('userDetails', {decrypt: true}));

  const sidebarData = [
    { logoimgfull: logoimgfull },
    { logoimgsm: logoimgsm },
    { sidebarFooterimg: sidebarFooterimg },
    { title: "Dashboard", link: "/admin/dashboard" },
    {
      title: "Master Data",
      submenu: true,
      icon: <BsClipboardDataFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          title: "Designation Master",
          subModule: "list",
          link: "/admin/sampurna-cms/master-data/designation",
        },
        {
          icon: <FaRegCircle />,
          title: "Department Master",
          link: "/admin/sampurna-cms/master-data/department",
          subModule: "list",
        },
        {
          icon: <FaRegCircle />,
          title: "Section",
          link: "/admin/sampurna-cms/master-data/section",
        },
        {
          icon: <FaRegCircle />,
          title: "Section Category",
          link: "/admin/sampurna-cms/master-data/sectionCategories",
        },
        {
          icon: <FaRegCircle />,
          title: "Category SubCategory",
          link: "/admin/sampurna-cms/master-data/subcategory",
        },
        {
          icon: <FaRegCircle />,
          title: "Degree",
          link: "/admin/sampurna-cms/master-data/degree",
        },
        {
          icon: <FaRegCircle />,
          title: "Complex Master",
          link: "/admin/sampurna-cms/master-data/complex",
          subModule: "list",
        },
         {
          icon: <FaRegCircle />,
          title: "Service Master",
          link: "/admin/sampurna-cms/master-data/services",
          subModule: "list",
        },
         {
          icon: <FaRegCircle />,
          title: "Industry Master",
          link: "/admin/sampurna-cms/master-data/industry",
          subModule: "list",
        },
      ],
    },
    {
      title: "User Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Users List",
          link: "/admin/user-management",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Manage Roles",
          link: "/admin/role-management",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Create New User",
          link: "/admin/user-management/create-user",
        },
        {
          icon: <FaRegCircle />,
          title: "Deleted Users",
          subModule: "delete",
          link: "/admin/user-management/deleted-users",
        },
        {
          icon: <FaRegCircle />,
          title: "Login History",
          subModule: "list",
          link: "/admin/user-management/login-history",
        },
      ],
    },
    // {
    //   title: "Plain User Management",
    //   submenu: true,
    //   icon: <PiUserCircleGearFill />,
    //   submenuItems: [
    //     {
    //       icon: <FaRegCircle />,
    //       subModule: "list",
    //       title: "Users List",
    //       link: "/admin/sampurna-cms/plain-user-management/user-list",
    //     },
    //     {
    //       icon: <FaRegCircle />,
    //       subModule: "create",
    //       title: "Create New User",
    //       link: "/admin/sampurna-cms/plain-user-management/add-user",
    //     },
    //   ],
    // },
    {
      title: "Notification Management",
      submenu: true,
      icon: <FaBell />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          title: "Create New Template",
          subModule: "create",
          link: "/admin/notification-management/create-new-template",
        },
        {
          icon: <FaRegCircle />,
          title: "Email Template",
          subModule: "list",
          link: "/admin/notification-management/email-template",
        },
        {
          icon: <FaRegCircle />,
          title: "SMS Template",
          subModule: "list",
          link: "/admin/notification-management/sms-template",
        },
        {
          icon: <FaRegCircle />,
          title: "Whatsapp Template",
          subModule: "list",
          link: "/admin/notification-management/whatsapp-template",
        },
        {
          icon: <FaRegCircle />,
          title: "Telegram Template",
          subModule: "list",
          link: "/admin/notification-management/telegram-template",
        },
      ],
    },
    {
      title: "Jobs Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Job List",
          link: "/admin/sampurna-cms/jobs-management/my-job-list",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Create New Job",
          link: "/admin/sampurna-cms/jobs-management/create-new-job",
        },
        // {
        //   icon: <FaRegCircle />,
        //   subModule: "view",
        //   title: "View Job",
        //   link: "/admin/sampurna-cms/jobs-management/my-job-list",
        // },
      ],
    },
    {
      title: "Content Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          title: "Blogs Management",
          subModule: "list",
          moduleName: "Blogs Management", // Added moduleName
          link: "/admin/sampurna-cms/blog-management/blog-list",
        },
        {
          icon: <FaRegCircle />,
          title: "Events Management",
          subModule: "list",
          moduleName: "Events Management", // Added moduleName
          link: "/admin/sampurna-cms/events-management/events-list",
        },
        {
          icon: <FaRegCircle />,
          title: "News Management",
          subModule: "list",
          moduleName: "News Management", // Added moduleName
          link: "/admin/sampurna-cms/news-management/news-list",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Podcast Management",
          moduleName: "Podcast Management", // Added moduleName
          link: "/admin/sampurna-cms/podcast-management/podcast-gallery",
        },
        {
          icon: <FaRegCircle />,
          title: "Photo Gallery",
          subModule: "list",
          moduleName: "Photo Gallery", // Added moduleName
          link: "/admin/sampurna-cms/photo-gallery/photo-gallery",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Video Gallery",
          moduleName: "Video Gallery", // Added moduleName
          link: "/admin/sampurna-cms/video-gallery/video-gallery",
        },
      ],
    },
    {
      title: "SEO Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "SEO Data List",
          link: "/admin/sampurna-cms/seo-management/seo-data-list",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Add SEO Details",
          link: "/admin/sampurna-cms/seo-management/add-seo-details",
        },
      ],
    },
    {
      title: "Thank You Note Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Add Thank You Note",
          link: "/admin/sampurna-cms/thank-you-notes/create-new-thank-you-notes",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Thank you notes",
          link: "/admin/sampurna-cms/thank-you-notes",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "My Given Thank you notes",
          link: "/admin/sampurna-cms/thank-you-notes/my-given-thank-you-notes",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "My Received Thank you notes",
          link: "/admin/sampurna-cms/thank-you-notes/my-received-thank-you-notes",
        },
      ],
    },
    {
      title: "Course Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Add Course",
          link: "/admin/sampurna-cms/course-management/add-new-course",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Courses List",
          link: "/admin/sampurna-cms/course-management/course-list",
        },
      ],
    },
    {
      title: "Team Profile Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Add Team Profile",
          link: "/admin/sampurna-cms/team-profile-management/add-team-profile",
        },
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Team Profile List",
          link: "/admin/sampurna-cms/team-profile-management/team-profile-list",
        },
      ],
    },
     {
      title: "Case Study Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Case Study List",
          link: "/admin/sampurna-cms/case-study-management/case-study-list",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Create New Case Study",
          link: "/admin/sampurna-cms/case-study-management/create",
        },
       
      ],
    },

     {
      title: "Industries Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "industry List",
          link: "/admin/sampurna-cms/industries-management/industries-list",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Create New Industry",
          link: "/admin/sampurna-cms/industries-management/create",
        },
        
      ],
    },

       {
      title: "Solution Management",
      submenu: true,
      icon: <PiUserCircleGearFill />,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          subModule: "list",
          title: "Solutions List",
          link: "/admin/sampurna-cms/solution-management/solutions-list",
        },
        {
          icon: <FaRegCircle />,
          subModule: "create",
          title: "Create New Solution",
          link: "/admin/sampurna-cms/solution-management/create",
        },
        
      ],
    },
    // {
    //   title: "Testimonials Management With Image",
    //   icon: <MdOutlineRateReview />,
    //   submenu: true,
    //   submenuItems: [
    //     {
    //       icon: <FaRegCircle />,
    //       title: "Create Testimonials",
    //       link: "/admin/sampurna-cms/testimonials-with-image/create-new-testimonials",
    //     },
    //     {
    //       icon: <FaRegCircle />,
    //       title: "Testimonials",
    //       link: "/admin/sampurna-cms/testimonials-with-image/testimonials",
    //     },
    //   ],
    // },
    {
      title: "Testimonials Management",
      icon: <MdOutlineRateReview />,
      submenu: true,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          title: "Create Testimonials",
          link: "/admin/sampurna-cms/testimonials-management/create-new-testimonial",
        },
        {
          icon: <FaRegCircle />,
          title: "Testimonials List",
          link: "/admin/sampurna-cms/testimonials-management/testimonials-list",
        },
      ],
    },
    // {
    //   title: "Testimonials Management With Video",
    //   icon: <MdOutlineRateReview />,
    //   submenu: true,
    //   submenuItems: [
    //     {
    //       icon: <FaRegCircle />,
    //       title: "Create Testimonials",
    //       link: "/admin/sampurna-cms/testimonials-with-video/create-new-testimonials",
    //     },
    //     {
    //       icon: <FaRegCircle />,
    //       title: "Testimonials List",
    //       link: "/admin/sampurna-cms/testimonials-with-video/testimonials",
    //     },
    //   ],
    // },
    {
      title: "Policy Management ",
      icon: <MdOutlineRateReview />,
      submenu: true,
      submenuItems: [
        {
          icon: <FaRegCircle />,
          title: "Add Policy",
          link: "/admin/sampurna-cms/policy-management/add-policy",
        },
        {
          icon: <FaRegCircle />,
          title: "List of Policies",
          link: "/admin/sampurna-cms/policy-management/policy-list",
        },
      ],
    },
  ];
  useEffect(() => {
    const userDetails = localStorage.getItem("userDetails");
    if (userDetails) {
      const userDetailsParse = JSON.parse(userDetails);
      setUserDetails(userDetailsParse);
    }
  }, []);

  const handleSidebarItemClick = (link) => {
    if (link) {
      router.push(link);
    }
  };

  const navbarData = [
    // { title: <MdMailOutline />, titleName: "Comming Soon" },
    { title: <FaRegBell />, titleName: "Comming Soon" },
    { image: profileimg },
  ];

  const profileMenus = [
    { image: profileimg },
    { title: "My Profile", icon: <BsBoxes /> },
    { title: "Sign Out", icon: <IoMdSettings /> },
    { title: "Web App", icon: <MdLogout />, link: "/web-app" },
    { title: "E-commerce", icon: <MdLogout />, link: "/e-commerce" },
  ];

  const content_Footer = {
    copyrightText:
      '<span className="w-full text-black font-normal">Copyright © ' +
      currentYear +
      ', <span className="text-[#0065B7] font-bold hover:text-site"><Link href="/"  target="_blank" >iAssureIT</Link></span> All Rights Reserved</span>',
    PrivacyPageURL: "",
    footerText:
      '<span className="text-black mr-1 mb-3">Designed & Developed By </span> <span className="font-bold left text-[#0065B7] hover:text-site "> <Link href="https://iassureit.com/" target="_blank"> iAssure International Technologies Pvt. Ltd.</Link></span>',
  };

  return (
    <div>
      <div className="block lg:flex sticky top-0 z-50">
        <div
          className={`sticky top-0 z-10 
            ${open ? "w-[100%] lg:w-[18%]" : " w-[100%] lg:w-[5%]"
            } duration-300 `}
        >
          <Logo sidebarData={sidebarData} open={open} setOpen={setOpen} />
        </div>
        <div
          className={`sticky top-0 left-0 z-50
              ${open ? "w-[100%] lg:w-[82%]" : " w-[100%] lg:w-[95%]"
            } duration-300`}
        >
          <Navbar
            navbarData={navbarData}
            profileMenus={profileMenus}
            onItemClick={handleSidebarItemClick}
            open={open}
            setOpen={setOpen}
          />
        </div>
      </div>

      <div className={`flex`}>
        <div
          className={`z-20 sticky bg-site
    ${open ? "w-[60%] lg:w-[18%]" : " w-[0%] lg:w-[5%]"
            }  duration-300 min-h-screen h-auto`}
        >
          <Sidebar
            sidebarData={sidebarData}
            onItemClick={handleSidebarItemClick}
            open={open}
            setOpen={setOpen}
            rolePermissions={userDetails?.accessAuthData}
          />
        </div>

        <div
          className={` 
              ${open
              ? "w-[40%] lg:w-[82%] overflow-x-hidden"
              : " w-[100%] lg:w-[95%]"
            } duration-300`}
        >
          {/* <idContext.Provider value={{ approvalId, setApprovalId }}> */}
          {children}
          <Footer inputData={content_Footer} />
          {/* </idContext.Provider> */}
        </div>
      </div>
      <div>


      </div>
    </div>
  );
}
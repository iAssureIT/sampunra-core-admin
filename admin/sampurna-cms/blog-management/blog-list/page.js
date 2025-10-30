"use client"
import AllBlogList from "@/widgets/BlogManagement/AllBlogList";
import MyBlogList from "@/widgets/BlogManagement/MyBlogList";
import { usePathname } from "next/navigation";

const BlogList = (props) => {
  const pathname = usePathname();
  const userExists = pathname.includes("/admin/sampurna-cms/");

  return (
    <div>
      <AllBlogList mainTitle="Blogs List" writeBtn="Add New Blog" userExists = {userExists? userExists :true} />
    </div> 
  );
};
export default BlogList;

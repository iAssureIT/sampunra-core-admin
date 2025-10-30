"use client"
import { usePathname } from "next/navigation";
// import MyNewsList from "@/widgets/NewsManagement/MyNewsList";
import NewsList from "@/widgets/NewsManagement/NewsList";

const NewsListPage = (props) => {
  const pathname = usePathname();
  const userExists = pathname.includes("/admin/");

  return (
    <div>
      <NewsList mainTitle="News List" writeBtn="Add New News" userExists = {userExists? userExists :true} />
    </div>
  );
};
export default NewsListPage;

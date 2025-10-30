"use client"
import { usePathname } from "next/navigation";
import MyEventList from "@/widgets/EventManagement/MyEventList";
const EventList = (props) => {
  const pathname = usePathname();
  const userExists = pathname.includes("/admin/sampurna-cms/");

  return (
    <div>
      <MyEventList mainTitle="Event List" writeBtn="Add New Event" userExists = {userExists? userExists :true} />
    </div>
  );
};
export default EventList;

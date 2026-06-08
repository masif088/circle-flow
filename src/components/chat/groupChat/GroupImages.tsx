import { ImagePath } from "@/constants";
import { GroupChatHeader } from "@/data/Chat";
import { useAppSelector } from "@/redux/hooks";
import Image from "next/image";

const GroupImages = () => {
  const { selectedUser } = useAppSelector((state) => state.chat);
  return (
    <div className="chat-time-chat group-chat">
      <ul>
        {GroupChatHeader.map((data, i) => (
          <li key={i}>
            <Image
              height={50}
              width={50}
              className="img-fluid rounded-circle"
              src={`${ImagePath}/${data}`}
              alt="user"
              unoptimized
            />
          </li>
        ))}
        <li>
          <div className="custom-name profile-count light-background">
            <p className="f-w-500">9+</p>
          </div>
        </li>
      </ul>
      <div>
        <span>{selectedUser?.name ? selectedUser?.name : "Meeting Department"}</span>
        <p>35 Members</p>
      </div>
    </div>
  );
};

export default GroupImages;

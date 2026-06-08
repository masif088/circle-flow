import { ImagePath } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import ContactEdit from "./ContactEdit";

const RightChatHeader = () => {
  const { selectedUser } = useAppSelector((state) => state.chat);

  return (
    <div className="right-sidebar-title">
      <div className="common-space">
        <div className="chat-time-chat">
          <div className="active-profile-chat">
            <Image
              height={50}
              width={50}
              className="img-fluid rounded-circle"
              src={`${ImagePath}/${selectedUser?.image ? `${selectedUser?.image}` : "avtar/3.jpg"}`}
              alt="user"
              unoptimized
            />
            <div className="status bg-success" />
          </div>
          <div>
            <span>{selectedUser?.name ? selectedUser?.name : "Cameron Williamson"}</span>
            <p>Online</p>
          </div>
        </div>
        <div className="d-flex gap-2 offcanvas-wrapper">
          <div className="contact-edit chat-alert">
            <SvgIcon iconId="spam" />
          </div>
          <ContactEdit dropClass="chat-alert" />
        </div>
      </div>
    </div>
  );
};

export default RightChatHeader;

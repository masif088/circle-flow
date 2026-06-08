import { ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { changeChat, createNewChatAsync } from "@/redux/reducers/ChatSlice";
import { AllMemberType } from "@/types/chat";
import Image from "next/image";
import { Badge } from "reactstrap";

const ChatUserProfile = () => {
  const { members, selectedUser, currentUser, chats } = useAppSelector((state) => state.chat);
  let activeChat = 0;
  if (selectedUser != null) activeChat = selectedUser.id;
  const dispatch = useAppDispatch();
  const changeChatClick = (selectUser: number) => {
    const currentUserId = currentUser?.id;
    const currentChat = chats.find(
      (x: { users: number[] }) =>
        currentUser?.id !== undefined && x.users.includes(currentUser?.id) && x.users.includes(selectUser)
    );
    if (currentChat) {
      dispatch(changeChat(selectUser));
    } else {
      dispatch(createNewChatAsync({ currentUserId, selectUser, chats }));
    }
  };
  return (
    <>
      {members && members.length > 0 ? (
        <ul className="chats-user">
          {members
            .filter((x: AllMemberType) => x.id !== currentUser?.id)
            .map((item: AllMemberType, id: number) => (
              <li
                className={`common-space ${activeChat === item.id ? "active" : ""}`}
                key={id}
                onClick={() => changeChatClick(item.id)}
              >
                <div className="chat-time">
                  <div className="active-profile">
                    <Image
                      height={50}
                      width={50}
                      className="img-fluid rounded-circle"
                      src={`${ImagePath}/${item.image}`}
                      alt="user"
                      unoptimized
                    />
                    <div className={`status bg-${item.online}`} />
                  </div>
                  <div>
                    <span>{item.name}</span>
                    <p>{item.status}</p>
                  </div>
                </div>
                <div>
                  <p>{item.time} </p>
                  {item.badge && (
                    <Badge color="light-success" className="badge-light-success">
                      15
                    </Badge>
                  )}
                </div>
              </li>
            ))}
        </ul>
      ) : (
        <div className="d-flex justify-content-center align-content-center">
          <p>Contact</p>
        </div>
      )}
    </>
  );
};

export default ChatUserProfile;

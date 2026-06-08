import { ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchChatMemberAsync, setChats, setSelectedUser } from "@/redux/reducers/ChatSlice";
import { AllMemberType, ChatsTypes, MessageTypes } from "@/types/chat";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SendMessage from "../privateChat/userChat/SendMessage";

const RighGroupChat = () => {
  const bottomRef = useRef<null | HTMLDivElement>(null);
  const [scroll, setScroll] = useState(0);
  const { allMembers, chats, selectedUser, currentUser } = useAppSelector((state) => state.chat);
  const dispatch = useAppDispatch();

  const fetchChatAsync = () => {
    if (chats.length > 0) {
      const currentUserId = 0;
      const chat = chats.filter((x: ChatsTypes) => x.users.includes(currentUserId));
      const selectedUser = chats[0].users.find((x: number) => x !== currentUserId);
      const oneSelect = allMembers.find((x: AllMemberType) => x.id === selectedUser);
      if (allMembers.length > 0) {
        dispatch(setChats(chat));
        dispatch(setSelectedUser(oneSelect));
      }
      if (allMembers.length > 0) {
        return allMembers.find((x: AllMemberType) => x.id === selectedUser);
      }
    }
  };

  useEffect(() => {
    dispatch(fetchChatMemberAsync());
    fetchChatAsync();
    setScroll(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, allMembers.length, chats.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, scroll]);

  const selectedChat =
    allMembers && chats && selectedUser && currentUser
      ? chats.find((x: ChatsTypes) => x.users.includes(currentUser?.id) && x.users.includes(selectedUser.id))
      : null;
  return (
    <div className="right-sidebar-Chats">
      <div className="msger">
        <div className="msger-chat">
          {selectedChat && selectedChat.messages.length > 0 ? (
            selectedChat.messages.map((item: MessageTypes, id: number) => {
              const participators = allMembers.find((x: AllMemberType) => x.id === item.sender);
              return (
                <div className={`msg ${item.sender === currentUser?.id ? "right" : "left"}-msg`} key={id}>
                  {item?.name ? (
                    <div className="msg-img" />
                  ) : (
                    <Image
                      height={50}
                      width={50}
                      src={`${ImagePath}/${
                        item.sender !== currentUser?.id ? participators?.image : "dashboard/profile.png"
                      }`}
                      className="rounded-circle img-30 h-auto"
                      alt="user"
                      unoptimized
                    />
                  )}
                  <div className="msg-bubble mx-2">
                    <div className="msg-info">
                      <div className="msg-info-name">{!item?.sender ? "Theresa Webb" : selectedUser?.name}</div>
                      <div className="msg-info-time">{item.time}</div>
                    </div>
                    <div className="msg-text">{item.text}</div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center mt-5">
              <Image
                height={60}
                width={60}
                className="img-fluid"
                src={`${ImagePath}/landing/icon/react/chat.png`}
                alt="start conversion"
                unoptimized
              />
              <p>Start Conversion</p>
            </div>
          )}
        </div>
        <SendMessage group={true} />
      </div>
    </div>
  );
};

export default RighGroupChat;

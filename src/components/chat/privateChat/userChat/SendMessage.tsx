import { TypeMessageHere } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { replyByUserAsync, sendMessageAsync } from "@/redux/reducers/ChatSlice";
import EmojiPicker from "emoji-picker-react";
import { FormEvent, useState } from "react";
import { Button, Form, Input } from "reactstrap";
import ChatDropMenu from "./ChatDropMenu";

const SendMessage = ({ group = false }: { group?: boolean }) => {
  const [messageInput, setMessageInput] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const { chats, selectedUser, currentUser } = useAppSelector((state) => state.chat);

  const dispatch = useAppDispatch();
  const addEmoji = (emoji: string) => {
    const text = `${messageInput}${emoji}`;
    setShowEmojiPicker(false);
    setMessageInput(text);
  };
  const handleMessageChange = (message: string) => {
    setMessageInput(message);
  };

  const handleMessagePress = () => {
    const container = document.getElementsByClassName("msger-chat")[0];
    setTimeout(function () {
      container?.scrollBy({ top: 200, behavior: "smooth" });
    }, 310);
    const currentUserId = currentUser?.id;
    const selectedUserId = selectedUser?.id;
    const selectedUserName = selectedUser?.name;
    if (messageInput.length > 0) {
      dispatch(sendMessageAsync({ currentUserId, selectedUserId, messageInput, chats }));
      setMessageInput("");
      setTimeout(() => {
        const replyMessage = "Hey This is " + selectedUserName + ", Sorry I'm busy right now, I will text you later";
        const randomUserId = group ? chats[Math.floor(Math.random() * chats.length)]?.id : selectedUserId;
        dispatch(replyByUserAsync({ currentUserId, selectedUserId, replyMessage, chats, randomUserId }));
      }, 2000);
    }
  };

  const submitFormData = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleMessagePress();
  };

  return (
    <Form className="msger-inputarea py-1" onSubmit={(e) => submitFormData(e)}>
      <ChatDropMenu />
      <Input
        className="msger-input two uk-textarea shadow-none"
        type="text"
        placeholder={TypeMessageHere}
        value={messageInput}
        onChange={(e) => handleMessageChange(e.target.value)}
      />
      <div>{showEmojiPicker ? <EmojiPicker onEmojiClick={({ emoji }) => addEmoji(emoji)} /> : null}</div>
      <div className="smiley-box">
        <div className="picker second-btn uk-button px-1" onClick={() => setShowEmojiPicker(!showEmojiPicker)} />
      </div>
      <Button color="primary" className="msger-send-btn" onClick={handleMessagePress}>
        <i className="fa fa-location-arrow" />
      </Button>
    </Form>
  );
};

export default SendMessage;

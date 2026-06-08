import { useState } from "react";
import EmailRightSide from "./emailRightSide";
import EmailSidebar from "./emailSidebar";

const MailBox = () => {
  const [navId, setNavId] = useState("1");

  return (
    <>
      <EmailSidebar navId={navId} setNavId={setNavId} />
      <EmailRightSide navId={navId} />
    </>
  );
};

export default MailBox;

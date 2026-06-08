import { ImagePath, TopRightToastTitle } from "@/constants";
import Image from "next/image";
import { useState } from "react";
import { Button, Toast, ToastBody, ToastHeader } from "reactstrap";

const TopRightToast = () => {
  const [visible, setVisible] = useState(false);
  const toggle = () => setVisible(!visible);
  const handleClick = () => {
    setVisible(true);
    setTimeout(() => setVisible(false), 8000);
  };
  return (
    <>
      <Button color="primary" onClick={handleClick}>
        {TopRightToastTitle}
      </Button>
      <div className="toast-container position-fixed top-0 end-0 p-3 toast-index toast-rtl">
        <Toast fade isOpen={visible}>
          <ToastHeader className="toast-img">
            <Image
              className="rounded me-2"
              src={`${ImagePath}/dashboard-5/profile.png`}
              alt="profile"
              width={100}
              height={100}
              unoptimized
            />
            <strong className="me-auto">{"Cuba Theme"}</strong>
            <small>{"5 min ago"}</small>
            <Button close className="p-0" onClick={toggle}></Button>
          </ToastHeader>
          <ToastBody className="toast-dark">{"Hello, I'm a web-designer."}</ToastBody>
        </Toast>
      </div>
    </>
  );
};
export default TopRightToast;

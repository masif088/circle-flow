import { BottomLeftToastTitle, ImagePath } from "@/constants";
import Image from "next/image";
import { useState } from "react";
import { Button, Toast, ToastHeader } from "reactstrap";
import UniqueToastContent from "../common/UniqueToastContent";

const BottomLeftToast = () => {
  const [visible, setVisible] = useState(false);
  const toggle = () => setVisible(!visible);
  const handleClick = () => {
    setVisible(true);
    setTimeout(() => setVisible(false), 8000);
  };
  return (
    <>
      <Button color="success" onClick={handleClick}>
        {BottomLeftToastTitle}
      </Button>
      <div className="toast-container position-fixed start-0 bottom-0 p-3 toast-index toast-rtl">
        <Toast fade isOpen={visible}>
          <ToastHeader className="toast-img" toggle={toggle}>
            <Image
              className="rounded me-2"
              src={`${ImagePath}/dashboard-5/profile.png`}
              alt="profile"
              width={100}
              height={100}
              unoptimized
            />
            <strong className="me-auto">{"Cuba Theme"}</strong>
          </ToastHeader>
          <UniqueToastContent visible={visible} setVisible={setVisible} />
        </Toast>
      </div>
    </>
  );
};
export default BottomLeftToast;

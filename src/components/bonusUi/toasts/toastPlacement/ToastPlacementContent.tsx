import { ImagePath } from "@/constants";
import { ToastPlacementContentProp } from "@/types/bonusUi";
import Image from "next/image";
import React from "react";
import { Toast, ToastBody, ToastHeader } from "reactstrap";

const ToastPlacementContent: React.FC<ToastPlacementContentProp> = ({ selectedPosition }) => {
  return (
    <div className="bg-light position-relative bd-example-toasts">
      <div className={`toast-container p-3 position-absolute ${selectedPosition}`} id="toastPlacement">
        <Toast>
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
            <small className="d-sm-block d-none">{"25 min ago"}</small>
          </ToastHeader>
          <ToastBody className="toast-dark txt-dark">
            <p className="toast-content">
              <em className="txt-danger">{"Attackers"}</em>
              {
                " on malicious activity may trick you into doing something dangrous like installing software or revealing your personal informations."
              }
            </p>
          </ToastBody>
        </Toast>
      </div>
    </div>
  );
};
export default ToastPlacementContent;

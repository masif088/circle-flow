import CommonModal from "@/components/shared/CommonModal";
import { ImagePath } from "@/constants";
import Image from "next/image";
import { Fragment, useState } from "react";
import { Button } from "reactstrap";
import OtherModal from "./OtherModal";

const ToggleModalBody = () => {
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const toggle2 = () => setOpen(!open);
  const data = { isOpen: modal, center: true, toggler: toggle };

  const ConnectNewAcc = () => {
    toggle();
    toggle2();
  };
  return (
    <Fragment>
      <Button color="dark" onClick={toggle}>
        Open first modal
      </Button>
      <CommonModal modalData={data}>
        <div className="modal-toggle-wrapper">
          <ul className="modal-img">
            <li>
              <Image src={`${ImagePath}/gif/whatapp.gif`} alt="whatsapp" width={100} height={100} unoptimized />
            </li>
            <li>
              <Image src={`${ImagePath}/gif/instagram.gif`} alt="instagram" width={100} height={100} unoptimized />
            </li>
            <li>
              <Image src={`${ImagePath}/gif/facebook.gif`} alt="facebook" width={100} height={100} unoptimized />
            </li>
          </ul>
          <h6>Remove your complete account from your phone or tablet to sign out of the Gmail app.</h6>
          <Button color="dark" className="rounded-pill w-100 mt-4" onClick={ConnectNewAcc}>
            Connect new account
          </Button>
          <Button color="transparent" className="rounded-pill w-100 dark-toggle-btn" onClick={toggle}>
            Cancel
          </Button>
        </div>
      </CommonModal>
      <OtherModal modal={open} toggle={toggle2} />
    </Fragment>
  );
};
export default ToggleModalBody;

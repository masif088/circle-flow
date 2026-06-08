import CommonModal from "@/components/shared/CommonModal";
import { ImagePath } from "@/constants";
import { ModalBodyProps } from "@/types/uiKits";
import Image from "next/image";
import Link from "next/link";
import { Button } from "reactstrap";

const OtherModal: React.FC<ModalBodyProps> = ({ modal, toggle }) => {
  const ModalData = { isOpen: modal, center: true, toggler: toggle };
  return (
    <CommonModal modalData={ModalData}>
      <div className="modal-toggle-wrapper">
        <ul className="modal-img">
          <li>
            <Image src={`${ImagePath}/gif/logout.gif`} alt="logout" width={100} height={100} unoptimized />
          </li>
        </ul>
        <h4 className="pt-3 text-center">Already leaving??</h4>
        <p className="text-center">{"Are you sure want to logout this dashboard?"}</p>
        <span className="d-block text-center mb-4">
          {"Not a member?"}
          <Link className="ms-1" href={"signUp"}>
            Register
          </Link>
        </span>
        <Button color="dark" className="d-flex m-auto" onClick={toggle}>
          Yes, Log out
        </Button>
      </div>
    </CommonModal>
  );
};
export default OtherModal;

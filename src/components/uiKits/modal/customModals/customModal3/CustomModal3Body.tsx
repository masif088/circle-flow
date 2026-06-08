import { ImagePath } from "@/constants";
import { CustomModalProps } from "@/types/uiKits";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import Link from "next/link";
import { Card, CardBody, Col, Modal } from "reactstrap";
import BalanceIconWrap from "./BalanceIconWrap";

const CustomModal3Body: React.FC<CustomModalProps> = ({ modal, toggle }) => {
  return (
    <Modal fade centered isOpen={modal} toggle={toggle}>
      <Col xl="12">
        <Card className="balance-box mb-0">
          <CardBody>
            <div className="balance-profile">
              <div className="balance-img">
                <Image src={`${ImagePath}/dashboard-4/user.png`} alt="user vector" width={60} height={60} unoptimized />
                <Link href={"Profile"} className="edit-icon">
                  <SvgIcon iconId="pencil" />
                </Link>
              </div>
              <span className="f-light d-block">Your Balance</span>
              <h5 className="mt-1">$768,987.90</h5>
              <BalanceIconWrap />
            </div>
          </CardBody>
        </Card>
      </Col>
    </Modal>
  );
};
export default CustomModal3Body;

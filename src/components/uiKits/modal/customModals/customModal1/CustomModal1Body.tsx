import { ImagePath } from "@/constants";
import { DemoModalData } from "@/data/uiKits/Modal";
import { CustomModalProps } from "@/types/uiKits";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import Link from "next/link";
import { Card, CardBody, Col, Modal } from "reactstrap";

const CustomModal1Body: React.FC<CustomModalProps> = ({ modal, toggle }) => {
  return (
    <Modal fade centered isOpen={modal} toggle={toggle}>
      <Col xl="12">
        <Card className="social-profile mb-0">
          <CardBody>
            <div className="social-img-wrap">
              <div className="social-img">
                <Image src={`${ImagePath}/dashboard-5/profile.png`} alt="profile" width={70} height={100} unoptimized />
              </div>
              <div className="edit-icon">
                <SvgIcon iconId="profile-check" />
              </div>
            </div>
            <div className="social-details">
              <h5 className="mb-1">
                <Link href={"Social"}>Brooklyn Simmons</Link>
              </h5>
              <span className="f-light">@brookly.simmons</span>
              <ul className="social-follow">
                {DemoModalData &&
                  DemoModalData.map((item, index) => (
                    <li key={index}>
                      <h5 className="mb-0">{item.class}</h5>
                      <span className="f-light">{item.text}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </CardBody>
        </Card>
      </Col>
    </Modal>
  );
};
export default CustomModal1Body;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/BasicCard";
import Image from "next/image";
import { Col } from "reactstrap";

const DarkCard = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper
        heading={CardHeaderData.DarkCard}
        className="bg-dark"
        bodyClass="bg-dark"
        footer={{ footerClass: "bg-dark mb-0 txt-light", content: `Card Footer` }}
      >
        <div className="d-flex align-items-center gap-3 pills-blogger">
          <div className="blog-wrapper">
            <Image
              className="blog-img"
              src={`${ImagePath}/dashboard-2/headphones.png`}
              alt="head-phone"
              width={100}
              height={100}
              unoptimized
            />
          </div>
          <div className="blog-content">
            <p className="light-white">
              <b className="fw-bold">Smart headphones</b> — also called smart earbuds or hearable — are high-tech in-ear
              devices that do more than transmit audio. These headphones are usually wireless, and they can sync up with
              your phone, tablet, computer or other Bluetooth-enabled device. The main appeal of hearables is
              convenience, as they allow you to complete common tasks without directly accessing your phone or computer.
              Smart wireless headphones sync up to other devices using Bluetooth technology, and many of their features
              rely on data from your smartphone or computer.
            </p>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default DarkCard;

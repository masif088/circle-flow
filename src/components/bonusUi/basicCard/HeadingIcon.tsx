import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/BasicCard";
import Image from "next/image";
import { Col } from "reactstrap";

const HeadingIcon = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.HeadingIcon}>
        <div className="d-flex gap-3 align-items-center list-behavior-1 mb-0">
          <div className="flex-shrink-0">
            <Image
              className="tab-img img-fluid"
              src={`${ImagePath}/blog/img.png`}
              alt="home"
              width={100}
              height={100}
              unoptimized
            />
          </div>
          <div className="flex-grow-1 ms-0">
            <p className="mb-0">
              {
                "We provide end to end digital solutions, right from designing your website/application development: Domain, Web Hosting, Email Hosting Registration, Search Engine Optimization and other Internet Marketing, Renewal of Services timely and effectively."
              }
            </p>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default HeadingIcon;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/BasicCard";
import Image from "next/image";
import { Col } from "reactstrap";

const WithoutShadow = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.WithoutShadow}>
        <div className="flex-space flex-wrap align-items-center">
          <Image
            className="tab-img img-fluid"
            src={`${ImagePath}/avtar/3.jpg`}
            alt="profile"
            width={100}
            height={100}
            unoptimized
          />
          <p>
            <strong>{"Visit Us: "}</strong>
            {"2600 Hollywood Blvd,Florida, United States-33020"}
            <br />
            <strong>{"Mail Us:"}</strong>
            {"contact@us@gmail.com"}
            <br />
            <strong>{"Contact Number: "}</strong>
            {"(954) 357-7760"}
          </p>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default WithoutShadow;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Scrollable";
import Image from "next/image";
import ScrollBar from "react-perfect-scrollbar";
import { Col } from "reactstrap";

const SmallSizeScrollbar = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.SmallSizeScrollbar}>
        <div className="scroll-bar-wrap">
          <ScrollBar className="scrollbar-margins large-margin custom-scrollbar scroll-demo pe-0">
            <div className="margin-scrollbar">
              <h6 className="pb-2">Solution for Business Transformation</h6>
            </div>
            <p>
              The Business transformation solution programme is a <b>multi-level engagement program</b> is designed to
              help Small and Medium-Sized Businesses and Startups create a strong, well-functioning business
              organization that produces the best results quickly and effectively.
              <Image
                width={800}
                height={600}
                className="img-fluid pt-3"
                src={`${ImagePath}/banner/3.jpg`}
                alt="business"
                unoptimized
              />
            </p>
            <p>
              The core of the programme is our internally developed <b>Business Management model</b> , &quot;Business
              Foundation & Management&quot;, which was tried and true for Indian business conditions while drawing
              inspiration from other successful global SME Business Management techniques.
            </p>
          </ScrollBar>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default SmallSizeScrollbar;

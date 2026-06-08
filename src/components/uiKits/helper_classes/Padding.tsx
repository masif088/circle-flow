import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, PaddingHelpers } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const Padding = () => {
  return (
    <Col xl="12">
      <CommonCardWrapper heading={CardHeaderData.Padding}>
        <div className="border-wrapper h-100 alert-light-light dark-helper">
          <div className="helper-common-box helper-p-wrapper">
            {PaddingHelpers.map((item, index) => (
              <div key={index} className={`helper-p-box ${item.className} bg-light border`}>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default Padding;

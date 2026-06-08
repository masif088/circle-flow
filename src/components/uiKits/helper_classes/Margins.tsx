import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, Sizes } from "@/data/uiKits/HelperClasses";
import { Col } from "reactstrap";

const Margins = () => {
  return (
    <Col xl="12">
      <CommonCardWrapper heading={CardHeaderData.Margins}>
        <div className="gradient-border">
          {Sizes.map((val) => (
            <div key={val} className="helper-common-box gap-0 mb-0">
              <div className={`helper-box m-${val} border bg-light`}></div>
              <span>{`m-${val}`}</span>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default Margins;

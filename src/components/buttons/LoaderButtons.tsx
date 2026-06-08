import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, LoaderButtonsData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const LoaderButtons = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.LoaderButtons} bodyClass="common-flex">
        {LoaderButtonsData.map((btn, index) => (
          <Button key={index} className={btn.className} color={"transparent"}>
            {btn.text} <i className={btn.iconClass}></i>
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default LoaderButtons;

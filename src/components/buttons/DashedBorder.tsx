import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DashedBorderData } from "@/data/buttons/Buttons";
import { Button, Col } from "reactstrap";

const DashedBorder = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.DashedBorder} bodyClass="common-flex">
        {DashedBorderData.map((btn, index) => (
          <Button key={index} className={`border-dashed-${btn.variant}`} color={"transparent"}>
            {btn.variant}
          </Button>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default DashedBorder;

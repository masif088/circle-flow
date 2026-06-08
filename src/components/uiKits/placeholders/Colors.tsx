import { Col, Placeholder } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, PlaceholderData } from "@/data/uiKits/Placeholders";

const Colors = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.Colors}>
        {PlaceholderData.map((item, index) => (
          <Placeholder animation="glow" tag="p" className="m-0" key={index}>
            <Placeholder className={`${item.bg ? ` bg-${item.bg}` : ""}`} xs="12" />
          </Placeholder>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default Colors;

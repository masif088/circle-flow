import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ColMdValues } from "@/data/uiKits/Grid";
import { Col, Row } from "reactstrap";

const GridForColumns = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.GridForColumns} bodyClass="grid-showcase">
        <Row>
          {ColMdValues.map((val, index) => (
            <Col key={index} md={val}>
              <span>{`col-md-${val}`}</span>
            </Col>
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default GridForColumns;

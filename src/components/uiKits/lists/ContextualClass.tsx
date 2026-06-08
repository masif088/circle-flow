import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ContextualListData } from "@/data/uiKits/List";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const ContextualClass = () => {
  return (
    <Col xxl="6" sm="12" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.ContextualClass} bodyClass="contextual-wrapper">
        <ListGroup>
          {ContextualListData &&
            ContextualListData.map((item, index) => (
              <ListGroupItem action className={`${item.class} text-dark`} key={index}>
                {item.htmlText}
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default ContextualClass;

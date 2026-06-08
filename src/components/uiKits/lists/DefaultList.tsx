import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ECommerce, LogoDesign, SEO, WebDesignDevelop } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/List";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const DefaultList = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultList} className="list-with-icon">
        <ListGroup>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" />
            {LogoDesign}
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" />
            {WebDesignDevelop}
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" />
            {ECommerce}
          </ListGroupItem>
          <ListGroupItem>
            <i className="icofont icofont-arrow-right" />
            {SEO}
          </ListGroupItem>
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default DefaultList;

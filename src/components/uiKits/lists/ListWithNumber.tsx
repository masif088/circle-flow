import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, NumberListData } from "@/data/uiKits/List";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const ListWithNumber = () => {
  return (
    <Col xl="4" xs="12">
      <CommonCardWrapper heading={CardHeaderData.ListWithNumber}>
        <ListGroup numbered>
          {NumberListData &&
            NumberListData.map((item, index) => (
              <ListGroupItem className={`fw-bold ${item.class}`} key={index}>
                {item.text}
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default ListWithNumber;

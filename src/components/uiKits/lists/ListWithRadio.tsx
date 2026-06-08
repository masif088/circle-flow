import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ListRadioData } from "@/data/uiKits/List";
import { Col, Input, Label, ListGroup, ListGroupItem } from "reactstrap";

const ListWithRadio = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.ListWithRadio}>
        <ListGroup>
          {ListRadioData &&
            ListRadioData.map((item, index) => (
              <ListGroupItem key={index}>
                <Input
                  className={`me-2 ${item.class}`}
                  id={`firstRadio${index}`}
                  type="radio"
                  name="listGroupRadio"
                  defaultChecked={item.check ? true : false}
                />
                <Label className="mb-0" htmlFor={`firstRadio${index}`} check>
                  {item.text}
                </Label>
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default ListWithRadio;

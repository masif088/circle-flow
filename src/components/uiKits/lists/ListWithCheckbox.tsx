import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ListCheckboxData } from "@/data/uiKits/List";
import { Col, Input, Label, ListGroup, ListGroupItem } from "reactstrap";

const ListWithCheckbox = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.ListWithCheckbox}>
        <ListGroup>
          {ListCheckboxData &&
            ListCheckboxData.map((item, index) => (
              <ListGroupItem key={index}>
                <Input
                  className={`me-2 checkbox-${item.class} ${index === 0 ? "active" : ""}`}
                  id={item.idFor}
                  type="checkbox"
                />
                <Label className={`mb-0 txt-${item.class}`} htmlFor={item.idFor} check>
                  {item.text}
                </Label>
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default ListWithCheckbox;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, HorizontalColor, HorizontalListData } from "@/data/uiKits/List";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const HorizontalList = () => {
  return (
    <Col xxl="6" xs="12" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.HorizontalList} bodyClass="contextual-wrapper">
        <div className="horizontal-list-wrapper dark-list">
          {HorizontalListData &&
            HorizontalListData.map((item, index) => (
              <ListGroup className={`fw-bold list-content ${item.class}`} key={index}>
                {item.data &&
                  item.data.map((data, i) => (
                    <ListGroupItem className={`${i === 0 && HorizontalColor[index]}`} key={i}>
                      {data}
                    </ListGroupItem>
                  ))}
              </ListGroup>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default HorizontalList;

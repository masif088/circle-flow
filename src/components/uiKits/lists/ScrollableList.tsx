import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, ScrollableListData } from "@/data/uiKits/List";
import Image from "next/image";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const ScrollableList = () => {
  return (
    <Col xxl="4">
      <CommonCardWrapper heading={CardHeaderData.ScrollableList} bodyClass="contextual-wrapper">
        <ListGroup className="pt-0 main-lists-content scrollbar-wrapper custom-scrollbar">
          {ScrollableListData &&
            ScrollableListData.map((item, index) => (
              <ListGroupItem action className={`list-hover-primary ${index === 0 ? " active" : ""}`} key={index}>
                <div className="list-wrapper gap-0">
                  <Image
                    className="list-img rounded-circle"
                    src={`${ImagePath}/${item.image}`}
                    alt="profile"
                    width={100}
                    height={100}
                    unoptimized
                  />
                  <div className="list-content">
                    <h6>{item.head}</h6>
                    <p>{item.mail}</p>
                    <small className={index !== 0 ? "text-muted" : ""}>{item.small}</small>
                  </div>
                </div>
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default ScrollableList;

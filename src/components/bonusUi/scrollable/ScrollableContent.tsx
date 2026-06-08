import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, ScrollableContentData } from "@/data/bonusUi/Scrollable";
import Image from "next/image";
import ScrollBar from "react-perfect-scrollbar";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const ScrollableContent = () => {
  return (
    <Col xxl="4" md="12">
      <CommonCardWrapper heading={CardHeaderData.ScrollableContent}>
        <ScrollBar className="vertical-scroll scroll-demo custom-scrollbar scroll-b-none">
          <ListGroup className="main-lists-content pt-0">
            {ScrollableContentData &&
              ScrollableContentData.map((item, index) => (
                <ListGroupItem action className={`list-hover-primary`} key={index}>
                  <div className="list-wrapper gap-0">
                    <Image
                      width={40}
                      height={40}
                      className="list-img"
                      src={`${ImagePath}/${item.image}`}
                      alt="user"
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
        </ScrollBar>
      </CommonCardWrapper>
    </Col>
  );
};
export default ScrollableContent;

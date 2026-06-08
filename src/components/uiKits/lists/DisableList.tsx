import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, DisableListData } from "@/data/uiKits/List";
import Image from "next/image";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const DisableList = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.DisableList} bodyClass="contextual-wrapper">
        <ListGroup>
          {DisableListData &&
            DisableListData.map((item, index) => (
              <ListGroupItem action className={`${item.class}`} key={index}>
                <Image
                  className="tab-img rounded-circle"
                  src={`${ImagePath}/${item.image}`}
                  alt="profile"
                  width={100}
                  height={100}
                  unoptimized
                />
                {item.text}
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default DisableList;

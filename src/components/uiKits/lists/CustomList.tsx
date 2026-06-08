import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, CustomListData } from "@/data/uiKits/List";
import Image from "next/image";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const CustomList = () => {
  return (
    <Col md="12">
      <CommonCardWrapper heading={CardHeaderData.CustomList}>
        <ListGroup>
          {CustomListData &&
            CustomListData.map((item, index) => (
              <ListGroupItem action className={`${item.class}`} key={index}>
                <div className="d-flex w-100 justify-content-between align-items-center">
                  <div className="list-wrapper">
                    <Image
                      className="list-img"
                      src={`${ImagePath}/user/${item.image}`}
                      alt="profile"
                      width={100}
                      height={100}
                      unoptimized
                    />
                    <div className="list-content">
                      <h6 className={index === 0 ? "txt-light" : ""}>{item.head}</h6>
                      <p className={index === 0 ? "txt-light" : ""}>{item.mail}</p>
                    </div>
                  </div>
                  <small>{item.span}</small>
                </div>
                <p className={`mb-1 ${index === 0 ? "txt-light" : ""}`}>{item.subtext}</p>
                <small className={index !== 0 ? "text-muted" : ""}>{item.follower}</small>
              </ListGroupItem>
            ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default CustomList;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { BorderPrimaryData, CardHeaderData } from "@/data/bonusUi/CreativeCard";
import Image from "next/image";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const BorderPrimary = () => {
  return (
    <Col md="6" xl="4">
      <CommonCardWrapper heading={CardHeaderData.BorderPrimary} className="common-hover">
        <ListGroup>
          {BorderPrimaryData.map((item) => (
            <ListGroupItem action className={`${item.id === 1 ? "active" : ""}`} key={item.id}>
              <Image
                className="rounded-circle"
                src={`${ImagePath}/user/${item.image}`}
                alt="user"
                width={100}
                height={100}
                unoptimized
              />
              {item.name}
            </ListGroupItem>
          ))}
        </ListGroup>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderPrimary;

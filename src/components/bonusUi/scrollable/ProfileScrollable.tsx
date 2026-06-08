import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData, ProfileScrollData } from "@/data/bonusUi/Scrollable";
import Image from "next/image";
import ScrollBar from "react-perfect-scrollbar";
import { Col, ListGroup, ListGroupItem } from "reactstrap";

const ProfileScrollable = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.ProfileScrollable}>
        <ScrollBar className="vertical-scroll scroll-demo custom-scrollbar scroll-b-none">
          <ListGroup>
            {ProfileScrollData &&
              ProfileScrollData.map((item, index) => (
                <ListGroupItem action className="list-hover-primary" key={index}>
                  <Image
                    width={40}
                    height={40}
                    className="rounded-circle"
                    src={`${ImagePath}/${item.image}`}
                    alt="user"
                    unoptimized
                  />
                  {item.text}
                </ListGroupItem>
              ))}
          </ListGroup>
        </ScrollBar>
      </CommonCardWrapper>
    </Col>
  );
};
export default ProfileScrollable;

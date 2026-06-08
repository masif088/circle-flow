import { ImagePath, MutualFriendsTitle } from "@/constants";
import { MutualFriendList } from "@/data/SocialApp";
import Image from "next/image";
import { useState } from "react";
import { Card, CardBody, Collapse } from "reactstrap";
import HeaderWithIcon from "../HeaderWithIcon";

const MutualFriends = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card className="mutual-friends">
      <HeaderWithIcon Heading={MutualFriendsTitle} isOpen={isOpen} setIsOpen={setIsOpen} />
      <Collapse isOpen={isOpen}>
        <CardBody className="social-status filter-cards-view">
          {MutualFriendList.map((data, index) => (
            <div className="d-flex" key={index}>
              <Image
                className="img-50 rounded-circle m-r-15"
                src={`${ImagePath}/user/${data.imageName}`}
                alt="user"
                width={50}
                height={50}
                unoptimized
              />
              <div className={`social-status ${data.socialClass}`} />
              <div className="flex-grow-1">
                <span className="f-w-600 d-block">{data.title}</span>
                <span className="d-block fw-normal">{data.email}</span>
              </div>
            </div>
          ))}
        </CardBody>
      </Collapse>
    </Card>
  );
};

export default MutualFriends;

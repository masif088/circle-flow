import { AddFriend, FollowingsTitle, Href, ImagePath } from "@/constants";
import { FollowingList } from "@/data/SocialApp";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Card, CardBody, Collapse } from "reactstrap";
import HeaderWithIcon from "../HeaderWithIcon";

const FollowingsCard = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card>
      <HeaderWithIcon Heading={FollowingsTitle} isOpen={isOpen} setIsOpen={setIsOpen} />
      <Collapse isOpen={isOpen}>
        <CardBody className="social-list filter-cards-view">
          {FollowingList.map((data, index) => (
            <div className="d-flex" key={index}>
              <Image
                className="img-50 img-fluid m-r-20 rounded-circle"
                alt="image"
                src={`${ImagePath}/user/${data.imageName}`}
                width={100}
                height={100}
                unoptimized
              />
              <div className="flex-grow-1">
                <span className="d-block">{data.name}</span>
                <Link href={Href}>{AddFriend}</Link>
              </div>
            </div>
          ))}
        </CardBody>
      </Collapse>
    </Card>
  );
};

export default FollowingsCard;

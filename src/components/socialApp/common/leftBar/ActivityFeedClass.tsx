import { ActivityFeedTitle, Href, ImagePath } from "@/constants";
import { FriendList } from "@/data/SocialApp";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Card, CardBody, Collapse } from "reactstrap";
import HeaderWithIcon from "../HeaderWithIcon";

const ActivityFeedClass = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card>
      <HeaderWithIcon Heading={ActivityFeedTitle} isOpen={isOpen} setIsOpen={setIsOpen} />
      <Collapse isOpen={isOpen}>
        <CardBody className="social-status filter-cards-view">
          {FriendList.map((data, index) => (
            <div className="d-flex" key={index}>
              <Image
                className="img-50 rounded-circle m-r-15"
                src={`${ImagePath}/user/${data.imageName}`}
                alt="user"
                width={50}
                height={50}
                unoptimized
              />
              <div className="flex-grow-1">
                <span className="f-w-600 d-block">{data.title}</span>
                <p>
                  Commented on Shaun Park&apos;s <Link href={Href}>Photo</Link>
                </p>
                <span className="light-span fw-normal">{data.time} Ago</span>
              </div>
            </div>
          ))}
        </CardBody>
      </Collapse>
    </Card>
  );
};

export default ActivityFeedClass;

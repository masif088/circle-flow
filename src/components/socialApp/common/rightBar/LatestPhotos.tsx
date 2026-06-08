import { ImagePath, LatestPhotosTitle } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import { useState } from "react";
import { Card, CardBody, Collapse } from "reactstrap";
import HeaderWithIcon from "../HeaderWithIcon";

const LatestPhotos = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card>
      <HeaderWithIcon Heading={LatestPhotosTitle} isOpen={isOpen} setIsOpen={setIsOpen} />
      <Collapse isOpen={isOpen}>
        <CardBody className="photos filter-cards-view">
          <ul>
            {dynamicNumber(8).map((data, index) => (
              <li key={index}>
                <div className="latest-post">
                  <Image
                    className="img-fluid"
                    alt="user"
                    src={`${ImagePath}/social-app/post-${data}.png`}
                    width={50}
                    height={50}
                    unoptimized
                  />
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Collapse>
    </Card>
  );
};

export default LatestPhotos;

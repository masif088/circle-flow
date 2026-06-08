import { ProfileIntroTitle } from "@/constants";
import { ProfileIntroList } from "@/data/SocialApp";
import Link from "next/link";
import { Fragment, useState } from "react";
import { Button, Card, CardBody, Collapse } from "reactstrap";
import HeaderWithIcon from "../HeaderWithIcon";

const ProfileIntroCard = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card>
      <HeaderWithIcon Heading={ProfileIntroTitle} isOpen={isOpen} setIsOpen={setIsOpen} />
      <Collapse isOpen={isOpen}>
        <CardBody className="filter-cards-view">
          {ProfileIntroList.map((data, index) => (
            <Fragment key={index}>
              <span className="mb-2 d-block">{data.title} :</span>
              <p>{data.paragraph}</p>
            </Fragment>
          ))}
          <div className="social-network theme-form">
            <span>Social Networks</span>
            <Link href="https://www.facebook.com/" target="_blank">
              <Button color="transparent" className="social-btn btn-fb text-center">
                <i className="fa fa-facebook m-r-5" />
              </Button>
            </Link>
            <Link href="https://www.twitter.com/" target="_blank">
              <Button color="transparent" className="social-btn btn-twitter text-center mx-1">
                <i className="fa fa-twitter m-r-5" />
              </Button>
            </Link>
            <Link href="https://dribbble.com/session/new" target="_blank">
              <Button color="transparent" className="social-btn btn-google text-center">
                <i className="fa fa-dribbble m-r-5" />
              </Button>
            </Link>
          </div>
        </CardBody>
      </Collapse>
    </Card>
  );
};

export default ProfileIntroCard;

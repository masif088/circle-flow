import { Followers, Following, ImagePath, Posts } from "@/constants";
import { SocialUserCardList } from "@/data/SocialApp";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Card, CardBody, Col } from "reactstrap";
import SocialMediaIcons from "./SocialMediaIcons";

const AllCards = () => {
  return (
    <Fragment>
      {SocialUserCardList.map((item) => (
        <Col xxl="3" md="6" xl="4" className="col-ed-4 box-col-4" key={item.id}>
          <Card className="social-profile">
            <CardBody>
              <div className="common-social-box">
                <div>
                  <div className="social-img-wrap">
                    <div className="social-img">
                      <Image src={`${ImagePath}/${item.avatar}`} alt="user" width={50} height={50} unoptimized />
                    </div>
                    <div className="edit-icon">
                      <SvgIcon iconId="profile-check" />
                    </div>
                  </div>
                </div>
                <div>
                  <h5>
                    <Link href="social_app">{item.name}</Link>
                  </h5>
                  <span className="c-o-light">{item.email}</span>
                </div>
              </div>
              <div className="social-details">
                <ul className="social-follow">
                  <li>
                    <h5 className="mb-0">{item.totalPost}</h5>
                    <span className="f-light">{Posts}</span>
                  </li>
                  <li>
                    <h5 className="mb-0">{item.follower}</h5>
                    <span className="f-light">{Followers}</span>
                  </li>
                  <li>
                    <h5 className="mb-0">{item.following}</h5>
                    <span className="f-light">{Following}</span>
                  </li>
                </ul>
                <SocialMediaIcons />
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Fragment>
  );
};
export default AllCards;

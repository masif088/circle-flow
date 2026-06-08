import { Href, ImagePath } from "@/constants";
import { SocialActions, SocialLinks } from "@/data/bonusUi/Tour";
import Image from "next/image";
import Link from "next/link";
import { Card, Col, Label, ListInlineItem, Row } from "reactstrap";

const UserCard = () => {
  return (
    <Col sm="12">
      <Card>
        <div className="profile-img-style">
          <Row className="g-2">
            <Col sm="8">
              <div className="d-flex">
                <Image
                  className="img-thumbnail rounded-circle me-3"
                  src={`${ImagePath}/user/7.jpg`}
                  alt="Generic placeholder image"
                  width={100}
                  height={100}
                  unoptimized
                />
                <div className="flex-grow-1 align-self-center">
                  <h6 className="mt-0 user-name">William C. Jennings</h6>
                  <div className="tour-wrapper">
                    <span>25 Jan</span>
                    <i className="tour-dot fa fa-circle"></i>
                    <span className="txt-danger">1 min read</span>
                  </div>
                </div>
              </div>
            </Col>
            <Col sm="4" className="align-self-center mt-0 text-end">
              <div className="social-media social-tour">
                <ul className="list-inline">
                  {SocialLinks.map((item, index) => (
                    <ListInlineItem key={index}>
                      <Link href={item.url} target="_blank">
                        <i className={item.iconClass}></i>
                      </Link>
                    </ListInlineItem>
                  ))}
                </ul>
                <div className="float-sm-end">
                  <small>10 Hours ago</small>
                </div>
              </div>
            </Col>
          </Row>
          <hr />
          <p className="block-ellipsis">
            A person who interacts with a given system, platform, or gadget in order to carry out a particular activity
            or obtain specific data is referred to as a user. A user is someone who interacts with software, websites,
            or electronic gadgets in the context of technology.
          </p>
          <Row className="g-3 mt-4 pictures" id="aniimated-thumbnials-2">
            <Col sm="6">
              <Link href={Href}>
                <div className="tour-blog">
                  <Image
                    className="img-fluid rounded"
                    src={`${ImagePath}/other-images/mountain.jpg`}
                    alt="mountain"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
              </Link>
            </Col>
            <Col sm="6">
              <Link href={Href}>
                <div className="tour-blog">
                  <Image
                    className="img-fluid rounded"
                    src={`${ImagePath}/other-images/sea.jpg`}
                    alt="sea"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
              </Link>
            </Col>
          </Row>
          <div className="like-comment step5 mt-4" data-intro="This is your like-comment-share icons">
            <ul className="list-inline">
              {SocialActions.map((action, index) => (
                <ListInlineItem key={index} className={`pe-3 ${action.borderRight ? "b-r-gray" : ""}`}>
                  <Label className="m-0">
                    <Link href={action.href}>
                      <i className={action.iconClass}></i>
                    </Link>
                    &nbsp;&nbsp;{action.label}
                  </Label>
                </ListInlineItem>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </Col>
  );
};

export default UserCard;

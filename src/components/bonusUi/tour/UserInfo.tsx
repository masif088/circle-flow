import { ProfileDetails, SocialLinks } from "@/data/bonusUi/Tour";
import Link from "next/link";
import { Card, CardBody, Col, ListInlineItem, Row } from "reactstrap";

const UserInfo = () => {
  return (
    <Col sm="12">
      <Card className="user-bio">
        <CardBody>
          <Row className="g-3">
            {ProfileDetails.map((item, index) => (
              <div className={item.colClass} key={index}>
                <div className={`ttl-info text-start ${item.extraClass || ""}`} {...(item.intro && { "data-intro": item.intro })}>
                  <h6>
                    <i className={`fa ${item.icon} pe-2`}></i> {item.title}
                  </h6>
                  <span className={item.extraClass}>{item.value}</span>
                </div>
              </div>
            ))}
            <Col xs="12">
              <div className="common-flex justify-content-center">
                <div className="social-media step4" data-intro="This is your social details">
                  <ul className="list-inline">
                    {SocialLinks.map((item, index) => (
                      <ListInlineItem key={index}>
                        <Link href={item.url} target="_blank">
                          <i className={item.iconClass}></i>
                        </Link>
                      </ListInlineItem>
                    ))}
                  </ul>
                </div>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default UserInfo;

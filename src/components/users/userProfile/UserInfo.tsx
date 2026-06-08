import { SocialLinks } from "@/data/bonusUi/Tour";
import Link from "next/link";
import { Card, CardBody, Col, Row } from "reactstrap";

interface UserInfoProps {
  user?: any;
}

const UserInfo = ({ user }: UserInfoProps) => {
  const details = [
    { title: "Email", value: user?.email || "N/A", icon: "fa-envelope", colClass: "col-sm-6 col-lg-4" },
    { title: "Role", value: user?.role || "N/A", icon: "fa-user", colClass: "col-sm-6 col-lg-4" },
    { title: "Company", value: user?.company || "N/A", icon: "fa-briefcase", colClass: "col-sm-6 col-lg-4" },
    { title: "Address", value: [user?.address, user?.city, user?.country].filter(Boolean).join(", ") || "N/A", icon: "fa-map-marker", colClass: "col-sm-12" },
  ];

  return (
    <Col sm="12">
      <Card className="user-bio">
        <CardBody>
          <Row className="g-3">
            {details.map((item, index) => (
              <div className={item.colClass} key={index}>
                <div className="ttl-info text-start">
                  <h6>
                    <i className={`fa ${item.icon} pe-2`}></i> {item.title}
                  </h6>
                  <span>{item.value}</span>
                </div>
              </div>
            ))}
            <Col xs="12">
              <div className="common-flex justify-content-center">
                <div className="social-media" data-intro="This is your social details">
                  <ul className="list-inline">
                    {SocialLinks.map((item, index) => (
                      <li className="list-inline-item" key={index}>
                        <Link href={item.url} target="_blank">
                          <i className={item.iconClass}></i>
                        </Link>
                      </li>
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

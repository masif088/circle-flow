import { ImagePath } from "@/constants";
import Image from "next/image";
import React from "react";
import { Col, Row, Card, CardHeader, CardBody, Button } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { ActivityList } from "@/data/dashboard/SchoolManagement";
import ShinningStars from "./ShinningStars";

const RightSidebar = () => {
  return (
    <Col xxl="3" className="d-xxl-block d-none box-col-none">
      <Row>
        <Col xl="12" className="d-xl-block d-none">
          <Card>
            <CardHeader className="card-no-border pb-4">
              <h5>Increase your knowledge by Learning!</h5>
            </CardHeader>
            <CardBody className="pt-0 position-relative pb-0 pe-0 increase-content">
              <div className="knowledge-wrapper">
                <div>
                  <p className="f-light">The essential way to learn about anything is by reading quality literature!</p>
                  <Button
                    color="primary"
                    className="btn-hover-effect f-w-500 knowledge-btn"
                    href="/courses/course_details"
                  >
                    Learn More
                  </Button>
                </div>
                <div className="knowledgebase-wrapper">
                  <Image
                    className="knowledge-img img-fluid w-100"
                    src={`${ImagePath}/dashboard-7/knowledge-base.png`}
                    alt="knowledge-base"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
        <Col xl="12" className="notification box-col-6 d-xl-block d-none">
          <Card>
            <CardHeader className="card-no-border">
              <div className="header-top">
                <h5>Notice Board</h5>
                <CommonDropdown />
              </div>
            </CardHeader>
            <CardBody className="pt-0 notice-board">
              <ul>
                {ActivityList.map((item, index) => (
                  <li className={`d-flex ${index === ActivityList.length - 1 ? "pb-0" : ""}`} key={index}>
                    <div className={item.dotClass}></div>
                    <div className="ms-3">
                      <p className="d-flex mb-2">
                        <span className="date-content light-background">{item.date}</span>
                      </p>
                      <h6>
                        {item.title}
                        <span className="dot-notification"></span>
                      </h6>
                      <p className="f-light">
                        {item.author} / {item.timeAgo}
                        {item.badge && <span className={item.badge.className}>{item.badge.text}</span>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </Col>
        <ShinningStars />
      </Row>
    </Col>
  );
};

export default RightSidebar;

import { ImagePath } from "@/constants";
import { CourseBoxList, SquareGroupList } from "@/data/dashboard/Onlinecourse";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import React from "react";
import CountUp from "react-countup";
import { Card, CardBody, Col, Row, Button } from "reactstrap";

const HelloCard = () => {
  return (
    <Col xxl="5" xl="8" className="col-ed-6 box-col-7">
      <Row>
        <Col sm="12">
          <Card className="o-hidden welcome-card">
            <CardBody>
              <h4 className="mb-3 mt-1 f-w-500 mb-0 f-22">
                Hello Walter
                <span>
                  <Image
                    className="common-img-size"
                    src={`${ImagePath}/dashboard-3/hand.svg`}
                    alt="hand vector"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </span>
              </h4>
              <p>Learn something new every day with world&apos;s best courses.Free online courses available.</p>
            </CardBody>
            <Image
              className="welcome-img"
              src={`${ImagePath}/dashboard-3/widget.svg`}
              alt="search image"
              width={100}
              height={100}
              unoptimized
            />
          </Card>
        </Col>
        {CourseBoxList.map((course) => (
          <Col sm="6" key={course.id}>
            <Card className="course-box">
              <CardBody>
                <div className="course-widget">
                  <div className={`course-icon ${course.iconColor || ""}`}>
                    <SvgIcon iconId={course.icon} className="fill-icon" />
                  </div>
                  <div>
                    <h4 className="mb-0">
                      <span className="counter">
                        <CountUp end={course.count} />
                      </span>
                      +
                    </h4>
                    <span className="f-light">{course.title}</span>
                    <Button color="light" className="f-light" href={course.link}>
                      View Course
                      <span className="ms-2">
                        <SvgIcon iconId="arrowright" className="fill-icon f-light" />
                      </span>
                    </Button>
                  </div>
                </div>
              </CardBody>
              <ul className="square-group">
                {SquareGroupList.map((item) => (
                  <li key={item.id} className={item.className}></li>
                ))}
              </ul>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default HelloCard;

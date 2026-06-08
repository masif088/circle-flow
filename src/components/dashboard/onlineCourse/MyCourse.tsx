import { Href, ImagePath } from "@/constants";
import { CourseCardList } from "@/data/dashboard/Onlinecourse";
import Image from "next/image";
import React from "react";
import { ArrowRight } from "react-feather";
import { Card, CardHeader, CardBody, Col } from "reactstrap";

const MyCourse = () => {
  return (
    <Col xxl="5" ed="12" className="box-col-12">
      <Card className="course-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">My Course</h5>
            <div className="card-header-right-icon">
              <a className="link-only" href={Href} target="_blank">
                View All
                <ArrowRight />
              </a>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="course-main-card">
            {CourseCardList.map((course) => (
              <div key={course.id} className="course-wrapper">
                <div className="course-icon-box">
                  <div className="icon-wrap">
                    <Image
                      src={`${ImagePath}/${course.icon}`}
                      alt={course.title}
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </div>
                  <Image
                    className="arrow-bg"
                    src={`${ImagePath}/${course.arrow}`}
                    alt="square border arrow"
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
                <h6 className="f-14">{course.title}</h6>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MyCourse;

import React, { Fragment } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { ImagePath } from "@/constants";
import { Badge, Card, CardBody, CardHeader, Col, Progress, UncontrolledTooltip } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
import { PriorityTaskList } from "@/data/dashboard/Projects";

const PriorityTask = () => {
  return (
    <Col xs="12">
      <Card className="tasks-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Priority Task</h5>
            <div className="arrow-group">
              <div className="prev">
                <i className="fa fa-arrow-right fa-flip-horizontal"></i>
              </div>
              <div className="next">
                <i className="fa fa-arrow-right"></i>
              </div>
            </div>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="task-box">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={2}
              navigation={{
                nextEl: ".next",
                prevEl: ".prev",
              }}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              loop={false}
            >
              {PriorityTaskList.map((task, index) => (
                <SwiperSlide key={index}>
                  <div className="task-box">
                    <div className="common-space">
                      <h6>{task.title}</h6>
                      <Badge color="" className={`${task.priorityColor}`}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="project-link">
                      On
                      <a href={task.projectLink} target="_blank">
                        {task.projectName}
                      </a>
                      Project
                    </p>
                    <div className="project-member">
                      <p>{task.progress}% Done</p>
                      <ul className="customers">
                        {task.members.map((member, idx) => (
                          <Fragment key={idx}>
                            <li id={`cus-${index}${idx}`}>
                              <Image
                                className="common-circle"
                                src={`${ImagePath}/${member.img}`}
                                alt={member.name}
                                width={100}
                                height={100}
                                unoptimized
                              />
                            </li>
                            <UncontrolledTooltip target={`cus-${index}${idx}`}>{member.name}</UncontrolledTooltip>
                          </Fragment>
                        ))}
                      </ul>
                    </div>
                    <div className="progress">
                      <Progress bar color={task.progressColor} value={task.progress} />
                    </div>
                    <p>Due: {task.due}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PriorityTask;

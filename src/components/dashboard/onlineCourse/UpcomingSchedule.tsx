import { ImagePath } from "@/constants";
import { ScheduleList } from "@/data/dashboard/Onlinecourse";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import React from "react";
import { Card, CardHeader, CardBody, Col, Button } from "reactstrap";

const UpcomingSchedule = () => {
  return (
    <Col xxl="4" md="7" className="col-ed-6 box-col-7">
      <Card className="schedule-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Upcoming Schedule</h5>
            <div className="card-header-right-icon">
              <Button color="light-primary" href="/courses/course_list_view">
                + Create
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="schedule-list">
            {ScheduleList.map((item) => (
              <li key={item.id} className={item.color}>
                <Image src={`${ImagePath}/${item.image}`} alt={item.title} width={100} height={100} unoptimized />
                <div>
                  <h6 className="mb-1">{item.title}</h6>
                  <ul>
                    <li className="f-light">
                      <SvgIcon iconId="bag" className="fill-icon f-light" />
                      <span>{item.date}</span>
                    </li>
                    <li className="f-light">
                      <SvgIcon iconId="clock" className="fill-icon f-success" />
                      <span>{item.time}</span>
                    </li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default UpcomingSchedule;

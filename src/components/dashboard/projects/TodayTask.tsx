import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { TodayTaskList } from "@/data/dashboard/Projects";
import SvgIcon from "@/utils/SvgIcon";
import { Card, CardHeader, CardBody, Col } from "reactstrap";

const TodayTask = () => {
  return (
    <Col xxl="3" xl="4" md="6" className="ord-xl-2 box-ord-2 box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Today&apos;s Task</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="task-card">
            {TodayTaskList.map((task) => (
              <li key={task.id} className="common-space">
                <div>
                  <span>{task.id.toString().padStart(2, "0")}</span>
                  <span className="text-truncate">{task.text}</span>
                </div>
                <SvgIcon
                  iconId={task.filled ? "fill-task-arrow" : "stroke-task-arrow"}
                  className={task.filled ? "fill-primary" : ""}
                />
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TodayTask;

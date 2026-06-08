import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import dynamic from "next/dynamic";
import { TaskStatisticsOptions } from "@/data/dashboard/Projects";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const TaskStatistics = () => {
  return (
    <Col xxl="3" xl="4" md="6" className="ord-xl-1 box-ord-1 box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Task Statistics</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="task-statistics">
            <div>
              <ReactApexChart
                options={TaskStatisticsOptions}
                series={TaskStatisticsOptions.series}
                type="donut"
                height={300}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TaskStatistics;

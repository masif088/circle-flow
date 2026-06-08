import React from "react";
import CommonDropdown from "../default/CommonDropdown";
import dynamic from "next/dynamic";
import { ProjectsAnalysisOption } from "@/data/dashboard/Projects";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProjectsAnalysis = () => {
  return (
    <Col xxl="6" xl="5" className="ord-xl-7 box-ord-7 box-col-6">
      <Card className="sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Projects Analysis</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="balance-data">
            <li>
              <span className="circle bg-primary"></span>
              <span className="c-light ms-1">Project</span>
            </li>
            <li>
              <span className="circle bg-warning"> </span>
              <span className="c-light ms-1">Task</span>
            </li>
            <li>
              <span className="circle bg-secondary"></span>
              <span className="c-light ms-1">Earnings</span>
            </li>
          </ul>
          <div>
            <Chart options={ProjectsAnalysisOption} series={ProjectsAnalysisOption.series} type="line" height={290} />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ProjectsAnalysis;

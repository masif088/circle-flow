import React from "react";
import CommonDropdown from "../default/CommonDropdown";
import { BalanceList, RecruAnalysisOption } from "@/data/dashboard/Hr";
import dynamic from "next/dynamic";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const RecruitmentAnalysis = () => {
  return (
    <Col xxl="12" sm="7" className="box-col-7">
      <Card className="sales-report project-analytics">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>
              Recruitment Analysis<span className="c-o-light f-14 ps-2 f-w-400">(Department Wise)</span>
            </h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 analytics-data">
          <ul className="balance-data">
            {BalanceList.map((item) => (
              <li key={item.id}>
                <span className={`circle ${item.colorClass}`}></span>
                <span className="c-light ms-2">{item.label}</span>
              </li>
            ))}
          </ul>
          <div className="project-analytics-wrapper">
            <div>
              <Chart options={RecruAnalysisOption} series={RecruAnalysisOption.series} type="bar" height={290} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default RecruitmentAnalysis;

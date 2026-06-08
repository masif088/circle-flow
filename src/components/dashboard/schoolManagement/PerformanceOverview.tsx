import { ImagePath } from "@/constants";
import { AttendanceCards, OptionsCurrentAcademic } from "@/data/dashboard/SchoolManagement";
import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
import { Card, CardHeader, CardBody, Row, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const PerformanceOverview = () => {
  return (
    <Col xl="8" xs="12" className="order-1 order-xl-0 box-col-7">
      <Card>
        <CardHeader>
          <div className="header-top">
            <h5 className="m-0">Performance Overview</h5>
            <div className="performance-right">
              <p className="mb-0">28-02-2024</p>
              <i className="fa fa-calendar txt-primary"></i>
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <Row className="g-md-0 g-4">
            <Col xl="5" md="4" className="box-col-12">
              <div className="attendance-chart">
                <div>
                  <Chart
                    options={OptionsCurrentAcademic}
                    series={OptionsCurrentAcademic.series}
                    type="polarArea"
                    height={240}
                  />
                </div>
              </div>
            </Col>
            <Col xl="7" md="8" className="box-col-none">
              <Row className="g-3">
                {AttendanceCards.map((card) => (
                  <Col xl="12" key={card.id}>
                    <div className="light-card attendance-card widget-hover">
                      <div className="left-overview-content">
                        <div className="svg-box">
                          <Image
                            src={`${ImagePath}/${card.icon}`}
                            alt={card.title}
                            width={25}
                            height={25}
                            unoptimized
                          />
                        </div>
                      </div>
                      <div className="right-overview-content">
                        <div>
                          <h6>{card.title}</h6>
                          <span className="text-muted text-ellipsis">{card.description}</span>
                        </div>
                        <div className="d-flex marks-count">
                          <h5>
                            {card.score}/<sub className="text-muted">{card.total}</sub>
                          </h5>
                          <div className="d-flex justify-content-center align-items-center">
                            <i className={`icon-arrow-${card.trendIcon} ${card.trendColor} pe-2 f-w-600`}></i>
                            <span className={`${card.trendColor} f-w-500`}>{card.trend}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PerformanceOverview;

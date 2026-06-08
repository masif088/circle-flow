import { Href, ImagePath } from "@/constants";
import { RadialBarChartConfig } from "@/data/dashboard/Onlinecourse";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useState } from "react";
import { Card, CardHeader, CardBody, Col, Button, InputGroup } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });
import Flatpickr from "react-flatpickr";

const TodayProgress = () => {
  const [date, setDate] = useState<Date | Date[]>(new Date());

  return (
    <>
      <Col xxl="2" xl="4" sm="6" className="col-ed-3 box-col-5">
        <Card className="get-card">
          <CardHeader className="card-no-border">
            <h5>Today Progress</h5>
            <span className="f-14 f-w-500 f-light">Your Daily Goal Almost Done!</span>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="progress-chart-wrap">
              <div id="progresschart">
                <ReactApexChart
                  options={RadialBarChartConfig}
                  series={RadialBarChartConfig.series}
                  type="radialBar"
                  height={330}
                  width={240}
                />
              </div>
            </div>
          </CardBody>
        </Card>
      </Col>
      <Col xl="2" className="d-xxl-block col-ed-3 d-sm-none box-col-none">
        <Card className="get-card overflow-hidden">
          <CardHeader className="card-no-border">
            <h5>Do You Want to Get</h5>
            <span className="f-14 f-w-500 f-light">Better Results?</span>
            <Button color="primary" className="btn-hover-effect" href={Href}>
              More Details
              <span className="ms-1">
                <SvgIcon iconId="arrowright" className="fill-icon" />
              </span>
            </Button>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="get-image text-center">
              <Image
                className="img-fluid common-img-size"
                src={`${ImagePath}/dashboard-3/better.png`}
                alt="laptop with men vector"
                width={100}
                height={100}
                unoptimized
              />
            </div>
          </CardBody>
        </Card>
      </Col>
      <Col xxl="3" sm="6" xl="5" className="col-ed-5 box-col-5">
        <Card className="default-inline-calender">
          <CardBody>
            <InputGroup className="main-inline-calender">
              <Flatpickr
                options={{
                  inline: true,
                  defaultDate: "2025-09-03",
                }}
                value={date}
                onChange={(selectedDates) => setDate(selectedDates)}
                render={({}, ref) => <div ref={ref} />}
              />
            </InputGroup>
          </CardBody>
        </Card>
      </Col>
    </>
  );
};

export default TodayProgress;

import { Href } from "@/constants";
import { StatisticsOptions } from "@/data/dashboard/Nft";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Statistics = () => {
  return (
    <Col xxl="4" lg="12" md="6" className="d-xxl-block d-xl-none d-block">
      <Card className="papernote-wrap statistics-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Statistics</h5>
            <a className="f-light d-flex align-items-center gap-1" href={Href}>
              View <i className="f-w-700 icon-arrow-right"></i>
            </a>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="d-flex">
            <li>
              <span className="f-light">Total art sold</span>
              <h5 className="counter">
                <CountUp end={135} />
              </h5>
            </li>
            <li>
              <span className="f-light">Total Earning</span>
              <h5>
                <span className="counter">
                  <CountUp end={908} />
                </span>
                ETH
              </h5>
            </li>
          </ul>
          <div className="statistic-chart-wrap">
            <div>
              <ReactApexChart options={StatisticsOptions} series={StatisticsOptions.series} type="area" height={242} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Statistics;

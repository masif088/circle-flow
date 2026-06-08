import { FinanceOption } from "@/data/dashboard/Crm";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const FinanceOverview = () => {
  return (
    <Col xxl="5" md="6" className="box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Finance Overview</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="finance-wrapper pt-0">
          <div className="common-flex">
            <h6>
              $
              <span className="counter">
                <CountUp end={634} />
              </span>
              k<span className="ms-1 c-o-light f-14">Revenue</span>
            </h6>
            <h6>
              $
              <span className="counter">
                <CountUp end={302} />
              </span>
              k<span className="ms-1 c-o-light f-14">Expenses</span>
            </h6>
          </div>
          <div className="finance-chart-wrapper">
            <div>
              <ReactApexChart options={FinanceOption} series={FinanceOption.series} type="bar" height={230} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default FinanceOverview;

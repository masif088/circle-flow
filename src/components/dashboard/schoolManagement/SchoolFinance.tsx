import { SchoolFinanceOption } from "@/data/dashboard/SchoolManagement";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SchoolFinance = () => {
  return (
    <Col xl="4" sm="6" className="box-col-5">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>School Finance</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="income-wrapper">
            <ul>
              <li>
                <div className="income-dot dot-primary"></div>
                <span className="text-muted">Income</span>
                <h6>
                  $
                  <span className="counter">
                    <CountUp end={57143} />
                  </span>
                </h6>
              </li>
              <li>
                <div className="income-dot dot-warning"></div>
                <span className="text-muted">Expense</span>
                <h6>
                  $
                  <span className="counter">
                    <CountUp end={39023} />
                  </span>
                </h6>
              </li>
              <li>
                <div className="income-dot dot-success"></div>
                <span className="text-muted">Revenue</span>
                <h6>
                  $
                  <span className="counter">
                    <CountUp end={18120} />
                  </span>
                </h6>
              </li>
            </ul>
            <div className="main-income-chart">
              <div>
                <Chart options={SchoolFinanceOption} series={SchoolFinanceOption.series} type="line" height={256} />
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SchoolFinance;

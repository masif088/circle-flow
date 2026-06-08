import { MonthlyTargetData } from "@/data/dashboard/Default";
import dynamic from "next/dynamic";
import { TrendingDown, TrendingUp } from "react-feather";
import { Badge, Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "./CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MonthlyTarget = () => {
  return (
    <Col xl="3" md="6" className="ord-xl-3 ord-md-4 box-ord-3">
      <Card className="monthly-header">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Monthly Target</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <div className="monthly-target">
            <div className="position-relative">
              <Chart options={MonthlyTargetData} series={MonthlyTargetData.series} type="radialBar" height={320} />
            </div>
          </div>
          <div className="target-content">
            <p>
              Revenue Surges! Today&apos;s earnings soar to $3653, marking an impressive uptick from last month. Keep
              the momentum going!
            </p>
            <div className="common-box">
              <ul className="common-flex">
                <li>
                  <h6>Revenue</h6>
                  <Badge color="light-success" className="common-space badge-light-success">
                    <TrendingUp className="me-1" />
                    $20k
                  </Badge>
                </li>
                <li>
                  <h6>Target</h6>
                  <Badge color="light-danger" className="common-space badge badge-light-danger">
                    <TrendingDown className="me-1" />
                    $16k
                  </Badge>
                </li>
                <li>
                  <h6>Today</h6>
                  <Badge color="light-success" className="common-space badge badge-light-success">
                    <TrendingUp className="me-1" />
                    $1.6k
                  </Badge>
                </li>
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MonthlyTarget;

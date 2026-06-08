import { VisitorsOptions } from "@/data/dashboard/Default";
import Chart from "react-apexcharts";
import CountUp from "react-countup";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "./CommonDropdown";

const Visitors = () => {
  return (
    <Col xxl="auto" xl="4" sm="6" className="box-col-4 ord-xl-5 box-ord-5">
      <Card>
        <CardHeader className="card-no-border pb-2">
          <div className="header-top">
            <h5>Visitors</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="visitor-chart pt-0">
          <div className="common-flex">
            <h6>
              <span className="counter">
                <CountUp end={98736} />
              </span>
              K
            </h6>
            <div className="d-flex">
              <p>
                ( <span className="txt-success f-w-500 me-1">+0.4%</span>Than last week)
              </p>
            </div>
          </div>
          <Chart options={VisitorsOptions} series={VisitorsOptions.series} type="line" height={160} id="visitor_chart" />
        </CardBody>
      </Card>
    </Col>
  );
};

export default Visitors;

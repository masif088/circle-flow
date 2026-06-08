import { Href } from "@/constants";
import { SalesWeekOption } from "@/data/dashboard/Crm";
import dynamic from "next/dynamic";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SalesPerWeek = () => {
  return (
    <Col xxl="3" sm="6" className="order-xxl-0 order-sm-3 box-col-6 box-ord-3">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top week-header">
            <h5>Sales Per Week</h5>
            <div className="card-header-right-icon">
              <Button color="light" className="f-w-500 c-o-light" href={Href}>
                Last 7 days
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="sales-data common-flex">
            <li>
              <span className="sale-value primary-20"></span>
              <span className="c-light ms-1">0-400</span>
            </li>
            <li>
              <span className="sale-value primary-70"></span>
              <span className="c-light ms-1">400-800</span>
            </li>
            <li>
              <span className="sale-value bg-primary"></span>
              <span className="c-light ms-1">800-1200</span>
            </li>
          </ul>
          <div className="sales-week-container">
            <div>
              <Chart options={SalesWeekOption} series={SalesWeekOption.series} type="heatmap" height={325} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SalesPerWeek;

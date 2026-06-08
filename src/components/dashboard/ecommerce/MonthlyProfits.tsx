import { OptionsProfit } from "@/data/dashboard/ECommerce";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "./CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MonthlyProfits = () => {
  return (
    <Col xxl="3" md="6" className="box-col-6 ord-xl-ii box-ord-2">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Monthly Profits</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="monthly-profit">
            <div>
              <Chart options={OptionsProfit} series={OptionsProfit.series} type="donut" height={250} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MonthlyProfits;

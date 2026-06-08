import { FleetStatusOption } from "@/data/dashboard/Logistics";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const FleetStatus = () => {
  return (
    <Col xl="4" md="6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Fleet Status</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="fleet-status-chart">
            <div>
              <Chart
                options={FleetStatusOption}
                series={FleetStatusOption.series}
                type="radialBar"
                height={FleetStatusOption.chart?.height}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default FleetStatus;

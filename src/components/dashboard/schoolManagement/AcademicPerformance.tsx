import { AcademicOption } from "@/data/dashboard/SchoolManagement";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AcademicPerformance = () => {
  return (
    <Col xxl="4" md="5">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Academic Performance</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="performance-wrap">
            <div>
              <Chart options={AcademicOption} series={AcademicOption.series} type="area" height={230} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AcademicPerformance;

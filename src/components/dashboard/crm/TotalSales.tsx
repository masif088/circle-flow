import { TotalSalesOption } from "@/data/dashboard/Crm";
import dynamic from "next/dynamic";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const TotalSales = () => {
  return (
    <Col sm="6">
      <Card className="widget-hover">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <div className="sales-header">
              <h5 className="m-0">Total Sales</h5>
              <span className="c-o-light f-w-500">Jan 1, 2024 - Mar 10, 2024</span>
            </div>
            <div className="card-header-right-icon">
              <Button color="light-primary" href="seller-list.html">
                See All
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 main-sale">
          <div className="sales-chart-wrap">
            <div>
              <ReactApexChart options={TotalSalesOption} series={TotalSalesOption.series} type="line" height={100} />
            </div>
          </div>
          <div className="sale-details">
            <h4 className="mb-0">$ 870.45k</h4>
            <span className="f-12 f-w-500 txt-success">
              <i className="icon-arrow-up me-1"></i>+8.3%
            </span>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TotalSales;

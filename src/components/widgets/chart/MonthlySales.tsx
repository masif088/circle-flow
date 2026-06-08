import { MonthlySalesOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MonthlySales = () => {
  return (
    <Col xl="5" lg="12" className="box-col-6">
      <div className="small-chart-widget chart-widgets-small">
        <Card>
          <CardHeader>
            <h5>Monthly Sales</h5>
          </CardHeader>
          <CardBody>
            <div className="chart-container">
              <Row>
                <Col xs="12">
                  <div>
                    <Chart options={MonthlySalesOption} series={MonthlySalesOption.series} type="radar" height={300} />
                  </div>
                </Col>
              </Row>
            </div>
          </CardBody>
        </Card>
      </div>
    </Col>
  );
};

export default MonthlySales;

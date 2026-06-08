import { LiveProductsOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const LiveProducts = () => {
  return (
    <Col xl="7" lg="12">
      <div className="small-chart-widget chart-widgets-small">
        <Card>
          <CardHeader>
            <h5>Live Products</h5>
          </CardHeader>
          <CardBody>
            <div className="chart-container">
              <Row>
                <Col xs="12">
                  <div>
                    <Chart options={LiveProductsOption} series={LiveProductsOption.series} type="area" height={320} />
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

export default LiveProducts;

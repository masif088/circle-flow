import { UsesChart } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Uses = () => {
  return (
    <Col xl="7" lg="12" className="box-col-12">
      <div className="small-chart-widget chart-widgets-small">
        <Card>
          <CardHeader>
            <h5>Uses</h5>
          </CardHeader>
          <CardBody>
            <div className="chart-container">
              <Row>
                <Col xs="12">
                  <div>
                    <ReactApexChart
                      id="chart-widget9"
                      options={UsesChart}
                      series={UsesChart.series}
                      type="bubble"
                      height={320}
                    />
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

export default Uses;

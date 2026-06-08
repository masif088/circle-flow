import { CryptoAnnOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CryptoAnnotations = () => {
  return (
    <Col xl="6" lg="12">
      <Card>
        <CardHeader>
          <h5>Crypto Annotations</h5>
        </CardHeader>
        <CardBody>
          <div className="chart-container">
            <Row>
              <Col xs="12">
                <div>
                  <Chart options={CryptoAnnOption} series={CryptoAnnOption.series} type="line" height={400} />
                </div>
              </Col>
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CryptoAnnotations;

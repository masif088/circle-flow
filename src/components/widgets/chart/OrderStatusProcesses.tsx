import { OrderStatusChart } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const OrderStatusProcesses = () => {
  return (
    <Col xl="7" lg="12" className="box-col-6">
      <Card>
        <CardHeader>
          <h5>Order Status </h5>
        </CardHeader>
        <CardBody>
          <div className="chart-container">
            <div>
              <ReactApexChart
                id="linechart"
                options={OrderStatusChart}
                series={OrderStatusChart.series}
                type="line"
                height={350}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderStatusProcesses;

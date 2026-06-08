import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BarChartTitle } from "@/constants";
import { BarChartData, BarChartOptions } from "@/data/charts/ChartJsChart";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const Bar = dynamic(() => import("react-chartjs-2").then((mod) => mod.Bar), { ssr: false });

const BarChart = () => {
  return (
    <Col xl="6" md="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={BarChartTitle} />
        <CardBody className="chart-block">
          <Bar data={BarChartData} options={BarChartOptions} width={778} height={400} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default BarChart;

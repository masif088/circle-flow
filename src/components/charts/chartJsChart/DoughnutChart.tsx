import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { DoughnutChartTitle } from "@/constants";
import { DoughnutData, DoughnutOption } from "@/data/charts/ChartJsChart";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const Doughnut = dynamic(() => import("react-chartjs-2").then((mod) => mod.Doughnut), { ssr: false });

const DoughnutChart = () => {
  return (
    <Col xl="6" md="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={DoughnutChartTitle} />
        <CardBody className="chart-block chart-vertical-center">
          <Doughnut data={DoughnutData} options={DoughnutOption} width={778} height={400} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default DoughnutChart;

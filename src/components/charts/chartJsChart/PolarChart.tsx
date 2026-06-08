import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { PolarChartTitle } from "@/constants";
import { PolarData, PolarOption } from "@/data/charts/ChartJsChart";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const PolarArea = dynamic(() => import("react-chartjs-2").then((mod) => mod.PolarArea), { ssr: false });

const PolarChart = () => {
  return (
    <Col xl="6" md="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={PolarChartTitle} />
        <CardBody className="chart-block chart-vertical-center">
          <PolarArea data={PolarData} options={PolarOption} width={778} height={410} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default PolarChart;

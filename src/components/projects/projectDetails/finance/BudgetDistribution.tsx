import { BudgetDistributionData } from "@/data/Projects";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const BudgetDistribution = () => {
  return (
    <Col xxl="4" xl="12" lg="4" className="box-col-12">
      <Card className="get-card">
        <CardHeader className="card-no-border">
          <h5>Budget Distribution</h5>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="project-chart-wrap">
            <div id="projectchart">
              <ApexCharts
                options={BudgetDistributionData}
                series={BudgetDistributionData.series}
                type="radialBar"
                height={300}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default BudgetDistribution;

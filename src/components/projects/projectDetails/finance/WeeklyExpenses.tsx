import { chartOptions } from "@/data/Projects";
import dynamic from "next/dynamic";
import { ArrowUp } from "react-feather";
import { Card, CardBody, Col } from "reactstrap";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const WeeklyExpenses = () => {
  return (
    <Col md="4" sm="6">
      <Card className="widget-2 budget-card">
        <CardBody className="common-space">
          <div>
            <span className="pb-2 c-o-light">Weekly Expenses</span>
            <h6>$70,000.00</h6>
            <span className="f-14 txt-success f-w-500">
              <ArrowUp className="me-1" />
              +2.7%
            </span>
          </div>
          <div className="expense-chart-wrap">
            <ApexCharts
              options={chartOptions}
              series={chartOptions.series}
              type="line"
              height={chartOptions.chart?.height}
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default WeeklyExpenses;

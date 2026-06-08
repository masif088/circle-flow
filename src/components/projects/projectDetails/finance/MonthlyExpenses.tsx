import { ArrowUp } from "react-feather";
import { Card, CardBody, Col } from "reactstrap";
import dynamic from "next/dynamic";
import { MonthlyExpensesOptions } from "@/data/Projects";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const MonthlyExpenses = () => {
  return (
    <Col md="4" sm="6">
      <Card className="widget-2 budget-card">
        <CardBody className="common-space">
          <div>
            <span className="pb-2 c-o-light">Monthly Expenses</span>
            <h6>$32,458.00</h6>
            <span className="f-14 txt-success f-w-500 txt-danger">
              <ArrowUp className="me-1" />
              -1.4%
            </span>
          </div>
          <div className="expense-chart-wrap">
            <ApexCharts
              options={MonthlyExpensesOptions}
              series={MonthlyExpensesOptions.series}
              type="bar"
              width="100%"
              height={MonthlyExpensesOptions.chart?.height}
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default MonthlyExpenses;

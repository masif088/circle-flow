import { Row } from "reactstrap";
import WeeklyExpenses from "./WeeklyExpenses";
import MonthlyExpenses from "./MonthlyExpenses";
import YearlyExpenses from "./YearlyExpenses";
import BudgetDetails from "./BudgetDetails";
import BudgetDistribution from "./BudgetDistribution";
import ProjectBudget from "./ProjectBudget";

const Finance = () => {
  return (
    <Row>
      <WeeklyExpenses />
      <MonthlyExpenses />
      <YearlyExpenses />
      <BudgetDetails />
      <BudgetDistribution />
      <ProjectBudget />
    </Row>
  );
};
export default Finance;

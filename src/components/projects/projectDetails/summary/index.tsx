import { Row } from "reactstrap";
import ProjectSummary from "./ProjectSummary";
import ToDoList from "./ToDoList";
import ProjectsPending from "./ProjectsPending";
import TaskOverview from "./TaskOverview";
import RecentActivity from "./recentActivity.tsx";
import TeamMembers from "./TeamMembers";
import Comments from "./Comments";

const Summary = () => {
  return (
    <Row>
      <ProjectSummary />
      <ToDoList />
      <ProjectsPending />
      <TaskOverview />
      <RecentActivity />
      <TeamMembers />
      <Comments />
    </Row>
  );
};
export default Summary;

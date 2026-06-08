import { TaskFilter } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setTaskFilter } from "@/redux/reducers/TaskSlice";
import { Button, Card, CardBody, Col, Nav, NavItem } from "reactstrap";
import Filter from "./Filter";
import HeaderProfile from "./HeaderProfile";
import NewTaskClass from "./NewTask";
import TaskInfo from "./TaskInfo";

const TaskSidebar = () => {
  const { taskFilter } = useAppSelector((state) => state.task);
  const dispatch = useAppDispatch();

  return (
    <Col xxl="3" className="box-col-6">
      <div className="md-sidebar">
        <Button tag="a" color="primary" className="md-sidebar-toggle" onClick={() => dispatch(setTaskFilter())}>
          {TaskFilter}
        </Button>
        <div className={`md-sidebar-aside job-left-aside ${taskFilter ? "open" : ""}`}>
          <div className="email-left-aside">
            <Card>
              <CardBody className="custom-scrollbar">
                <div className="email-app-sidebar left-bookmark task-sidebar">
                  <HeaderProfile />
                  <Nav className="main-menu">
                    <NavItem>
                      <NewTaskClass />
                    </NavItem>
                    <NavItem>
                      <Filter />
                    </NavItem>
                    <NavItem>
                      <TaskInfo />
                    </NavItem>
                  </Nav>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default TaskSidebar;

import { Card, CardBody, Col } from "reactstrap";
import ToDoHeader from "./ToDoHeader";
import ToDoList from "./ToDoList";

const ToDoBody = () => {
  return (
    <Col xxl="9" xl="8" className="box-col-12">
      <Card className="todo-tasks">
        <ToDoHeader />
        <CardBody className="custom-scrollbar">
          <ToDoList />
        </CardBody>
      </Card>
    </Col>
  );
};

export default ToDoBody;

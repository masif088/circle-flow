import { setTaskImportance, setTaskStatus } from "@/redux/reducers/TaskSlice";
import { useDispatch } from "react-redux";
import { Col, Form, Input, Label, Row } from "reactstrap";

const Filter = () => {
  const dispatch = useDispatch();

  return (
    <Form className="g-3 needs-validation" noValidate>
      <Row>
        <Col xs="12" className="mb-3">
          <Label for="taskStatus">Task Status</Label>
          <Input
            type="select"
            name="taskStatus"
            id="taskStatus"
            onChange={(e) => dispatch(setTaskStatus(e.target.value))}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="On Hold">On Hold</option>
            <option value="Completed">Completed</option>
          </Input>
        </Col>
        <Col xs="12" className="mb-3">
          <Label for="taskImportance">Task Importance</Label>
          <Input
            type="select"
            name="taskImportance"
            id="taskImportance"
            onChange={(e) => dispatch(setTaskImportance(e.target.value))}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </Input>
        </Col>
        <Col xs="12">
          <Label for="taskDueDate">Task Due Date</Label>
          <Input type="date" name="taskDueDate" id="taskDueDate" placeholder="Date" />
        </Col>
      </Row>
    </Form>
  );
};

export default Filter;

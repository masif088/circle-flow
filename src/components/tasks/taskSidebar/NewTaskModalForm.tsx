import { Cancel, Save } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addNewTask, setAddModal, setValidation } from "@/redux/reducers/TaskSlice";
import { AddTaskData } from "@/types/tasks";
import { SubmitHandler, useForm } from "react-hook-form";
import { Button, Col, Form, Input, Label, Row } from "reactstrap";
import { TaskRadioRow } from "./TaskRadioRow";

export const NewTaskModalForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { validation } = useAppSelector((state) => state.task);
  const dispatch = useAppDispatch();

  const AddTask: SubmitHandler<AddTaskData> = (data) => {
    if (data.title !== "" && data.subTitle !== "" && data.description !== "") {
      dispatch(addNewTask(data));
      dispatch(setAddModal());
      dispatch(setValidation(false));
    }
  };

  return (
    <Form className="form-bookmark needs-validation" onSubmit={handleSubmit(AddTask)}>
      <Row>
        <Col md="12" className="mb-3 mt-0">
          <Label>{"Add Task"}</Label>
          <Input
            type="text"
            placeholder="Enter your task name"
            className={`${validation && `${errors.title ? "is-invalid" : "is-valid"}`}`}
            {...register("title", { required: true })}
          />
        </Col>
        <Col md="12" className="mb-3 mt-0">
          <Label>{"Task Name"}</Label>
          <Input
            type="text"
            placeholder="Enter your task details..."
            className={`${validation && `${errors.subTitle ? "is-invalid" : "is-valid"}`}`}
            {...register("subTitle", { required: true })}
          />
        </Col>
        <TaskRadioRow />
        <Col md="6" className="mb-3 mt-0">
          <Label for="validationSelectStatus">Task Status</Label>
          <Input type="select">
            <option value="1">Pending</option>
            <option value="2">In Progress</option>
            <option value="3">On Hold</option>
            <option value="4">Completed</option>
          </Input>
        </Col>
        <Col md="6" className="mb-3 mt-0">
          <Label for="validationSelectImportance">Task Importance</Label>
          <Input type="select" className={`js-example-disabled-results form-control `}>
            <option value="1">Low</option>
            <option value="2">Medium</option>
            <option value="3">High</option>
          </Input>
        </Col>
        <Col xs="12">
          <Label for="formFileMultiple">Attach Files</Label>
          <Input id="formFileMultiple" type="file" />
        </Col>
      </Row>
      <Button color="secondary" className="me-1" type="submit" onClick={() => dispatch(setValidation(true))}>
        {Save}
      </Button>
      <Button color="primary" onClick={() => dispatch(setAddModal())}>
        {Cancel}
      </Button>
    </Form>
  );
};

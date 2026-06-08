import { AddTask } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addNewTodo, setTask } from "@/redux/reducers/ToDoSlice";
import React from "react";
import { Button, CardHeader, Form, Input, InputGroup } from "reactstrap";

const ToDoHeader = () => {
  const { task } = useAppSelector((state) => state.todo);
  const dispatch = useAppDispatch();
  const onTaskChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setTask(e.currentTarget.value));
  };
  const handleNewTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (task !== "") {
      dispatch(addNewTodo(task));
      dispatch(setTask(""));
    }
  };
  return (
    <CardHeader>
      <Form onSubmit={handleNewTask}>
        <InputGroup>
          <Input value={task} placeholder={"Enter new task here..."} onChange={(e) => onTaskChanged(e)} />
          <Button color="primary" type="submit">
            {AddTask}
          </Button>
        </InputGroup>
      </Form>
    </CardHeader>
  );
};

export default ToDoHeader;

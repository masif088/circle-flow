import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { removeItems, updateTodo } from "@/redux/reducers/ToDoSlice";
import { ToDoProp } from "@/types/todo";
import { Button, Input } from "reactstrap";

const ToDoList = () => {
  const { todoList } = useAppSelector((state) => state.todo);
  const dispatch = useAppDispatch();
  const handleMarkedTodo = (item: ToDoProp) => {
    if (item.status === "completed") {
      dispatch(updateTodo({ id: item.id, status: "pending" }));
    } else if (item.status === "pending") {
      dispatch(updateTodo({ id: item.id, status: "completed" }));
    }
  };
  return (
    <ul id="todo-list" className="checkbox-checked">
      {todoList.length !== 0 ? (
        todoList.map((item, i) => (
          <li key={i}>
            <Input
              type="checkbox"
              className="form-check-input checkbox-primary"
              checked={item.status == "completed"}
              onChange={() => handleMarkedTodo(item)}
            />
            <span className={`task ${item.status === "completed" ? "completed" : ""}`}>{item.title}</span>
            <div className="task-date">
              <span className="c-o-light">{item.date}</span>
              <Button color="primary" className="delete-button" onClick={() => dispatch(removeItems(item))}>
                <i className="fa fa-trash"></i>
              </Button>
            </div>
          </li>
        ))
      ) : (
        <div className="text-center">No Any Todo</div>
      )}
    </ul>
  );
};

export default ToDoList;

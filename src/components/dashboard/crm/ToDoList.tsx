import { TodoList } from "@/data/dashboard/Crm";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { Href } from "@/constants";

const ToDoList = () => {
  return (
    <Col xxl="3" md="6" className="box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>To Do List</h5>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="crm-todo-list">
            {TodoList.map((todo) => (
              <li key={todo.id} className="d-flex align-items-center">
                <span className={todo.lineClass}></span>
                <div className="flex-shrink-0">
                  <div className="form-check">
                    <input className="form-check-input checkbox-primary" type="checkbox" />
                  </div>
                </div>
                <div className="flex-grow-1">
                  <a href={Href}>{todo.title}</a>
                  <span className="mb-0">Written by {todo.author}</span>
                </div>
                <CommonDropdown />
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ToDoList;

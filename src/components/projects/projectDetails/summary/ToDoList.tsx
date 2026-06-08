import { Tasks } from "@/data/Projects";
import { useState } from "react";
import { Button, Card, CardBody, Col, Dropdown, DropdownItem, DropdownMenu, Input } from "reactstrap";
import CommonProjectHeader from "../common/CommonProjectHeader";

const ToDoList = () => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenDropdownId((prev) => (prev === id ? null : id));
  };

  return (
    <Col xxl="4" md="6" className="order-xxl-0 order-sm-1 box-col-6 box-ord-1">
      <Card>
        <CommonProjectHeader title="To Do List" view="to_do" />
        <CardBody className="pt-0 project-todo">
          <ul className="crm-todo-list">
            {Tasks.map((task) => (
              <li key={task.id} className="d-flex align-items-center">
                <span className={task.lineClass}></span>
                <div className="flex-shrink-0">
                  <div className="form-check">
                    <Input className={` ${task.checkboxClass}`} type="checkbox" value="" id={`task-${task.id}`} />
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h6 className="f-w-400">{task.title}</h6>
                  <span className="mb-0">{task.description}</span>
                </div>
                <Dropdown className="icon-dropdown" isOpen={openDropdownId === task.id} toggle={() => handleToggle(task.id)}>
                  <Button color="transparent" className="dropdown-toggle" id={`appointmentDropdown-${task.id}`} onClick={() => handleToggle(task.id)}>
                    <i className="icon-more-alt"></i>
                  </Button>
                  <DropdownMenu end>
                    <DropdownItem>Completed</DropdownItem>
                    <DropdownItem>Reschedule</DropdownItem>
                    <DropdownItem>Repeat</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ToDoList;

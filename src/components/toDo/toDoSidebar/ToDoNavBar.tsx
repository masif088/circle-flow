import { AllTask, Completed, Href, Pending, ToDoList } from "@/constants";
import { SideBartList } from "@/data/Todo";
import { useAppSelector } from "@/redux/hooks";
import Link from "next/link";
import { CheckCircle } from "react-feather";
import { Badge, Button, Nav, NavItem } from "reactstrap";

const ToDoNavBar = () => {
  const { todoList } = useAppSelector((state) => state.todo);

  return (
    <Nav className="main-menu">
      <NavItem>
        <Button color="primary" block className="badge-light btn-mail w-100 text-white">
          <CheckCircle className="me-2" />
          {ToDoList}
        </Button>
      </NavItem>
      {SideBartList.map((item, i) => (
        <NavItem key={i}>
          <Link href={Href}>
            <span className={`iconbg bg-light-${item.color}`}> {item.icon}</span>
            <span className="title ms-2">{item.title}</span>
            <Badge color={item.title === "In Process" ? "primary" : item.color} className="text-white">
              {item.title === AllTask && todoList.length}
              {item.title === Completed && todoList.filter((data) => data.status === "completed").length}
              {item.title === Pending && todoList.filter((data) => data.status === "pending").length}
            </Badge>
          </Link>
        </NavItem>
      ))}
    </Nav>
  );
};

export default ToDoNavBar;

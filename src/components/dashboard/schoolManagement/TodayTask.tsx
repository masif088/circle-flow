import { TasksList } from "@/data/dashboard/SchoolManagement";
import SvgIcon from "@/utils/SvgIcon";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Input,
  Label,
  Progress,
  Table,
  UncontrolledDropdown,
} from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { Href } from "@/constants";

const TodayTask = () => {
  return (
    <Col xl="8" className="order-2">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Today&apos;s Task</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0 task-table">
          <div className="main-task">
            <span className="text-muted">
              2 Task
              <span className="txt-success">
                completed <span className="text-muted"> out of 12</span>
              </span>
            </span>
            <div className="progress task-progress">
              <Progress bar color="success" className="w-50" value={50} />
            </div>
          </div>
          <div className="recent-table currency-table task-table">
            <Table responsive>
              <tbody className="main-task-wrapper">
                {TasksList.map((task, index) => (
                  <tr key={task.id} className={(index + 1) % 2 == 0 ? "light-card" : ""}>
                    <td>
                      <div className="d-flex">
                        <div className="form-check checkbox-width checkbox checkbox-primary mb-0">
                          <Input className="from-check-input" id={`checkbox-task-${task.id}`} type="checkbox" />
                          <Label className="form-check-label" htmlFor={`checkbox-task-${task.id}`}></Label>
                        </div>
                        <div className="d-flex align-items-center gap-2 justify-content-center">
                          <div>
                            <a className="pb-1" href={Href}>
                              {task.title}
                            </a>
                            <ul className="task-icons">
                              <li>
                                <span className="text-muted">{task.classNumber}</span>
                              </li>
                              <li className="f-light flex-wrap">
                                <SvgIcon iconId="clock" className="fill-icon fill-primary" />
                                <span>{task.time}</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {task.status === "In Progress" ? (
                        <Button color="tranparent" className="button-primary">{task.status}</Button>
                      ) : (
                        <Button color="transparent" className="badge-light-success">{task.status}</Button>
                      )}
                    </td>
                    <td className="icons-box">
                      <div className="d-flex align-items-center gap-2">
                        <div className="square-white">
                          <i className="fa fa-pencil"></i>
                        </div>
                        <div className="square-white">
                          <i className="fa fa-trash"></i>
                        </div>
                        <div className="square-white">
                          <i className="fa fa-print"></i>
                        </div>
                      </div>
                    </td>
                    <td className="icons-box-2 ps-0">
                      <UncontrolledDropdown direction="down" className="open-options">
                        <DropdownToggle tag="div" className="square-white" id={`dropdown-task-${task.id}`}>
                          <i className="fa fa-ellipsis-v"></i>
                        </DropdownToggle>
                        <DropdownMenu end className="dropdown-block" aria-labelledby={`dropdown-task-${task.id}`}>
                          <DropdownItem className="square-white border-top-0">
                            <i className="fa fa-pencil"></i>
                          </DropdownItem>
                          <DropdownItem className="square-white border-top-0">
                            <i className="fa fa-trash"></i>
                          </DropdownItem>
                          <DropdownItem className="square-white border-top-0">
                            <i className="fa fa-print"></i>
                          </DropdownItem>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TodayTask;

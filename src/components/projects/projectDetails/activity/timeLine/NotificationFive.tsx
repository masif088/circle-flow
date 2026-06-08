import { ImagePath } from "@/constants";
import { NotificationFiveImages } from "@/data/Projects";
import Image from "next/image";
import { Badge, Button, Table, UncontrolledTooltip } from "reactstrap";

const NotificationFive = () => {
  return (
    <li className="d-flex">
      <div className="activity-dot-primary"></div>
      <div className="w-100 ms-3">
        <h6 className="f-w-400">Task has emerged in the &apos;Mofi&apos; template, awaiting your action.</h6>
        <span className="date-time">
          At 8:05 PM by
          <span className="activity-profile">
            <Image
              className="img-fluid"
              src={`${ImagePath}/user/common-user/8.png`}
              alt="user"
              width={26}
              height={26}
              unoptimized
            />
            <span>Jacob Jones</span>
          </span>
        </span>
        <div className="mt-3">
          <div className="custom-scrollbar">
            <Table responsive className="project-task-note">
              <thead className="project-header">
                <tr>
                  <th scope="col">Project </th>
                  <th scope="col">Task </th>
                  <th scope="col">Assigned To</th>
                  <th scope="col">Status </th>
                  <th scope="col">Due Date</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className="project-content">
                <tr>
                  <td>Chitchat Template</td>
                  <td>Make a creating an account profile</td>
                  <td>
                    <ul className="common-f-start">
                      {NotificationFiveImages.map((img, imgItemIndex) => (
                        <li key={imgItemIndex}>
                          <Image
                            className="rounded-circle"
                            src={`${ImagePath}/${img.path}`}
                            alt="user"
                            id={`NotificationFive-${imgItemIndex}`}
                            width={30}
                            height={30}
                            unoptimized
                          />
                          <UncontrolledTooltip target={`NotificationFive-${imgItemIndex}`}>
                            {img.tooltip}
                          </UncontrolledTooltip>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <Badge color="light-success" className="badge-light-success txt-success">
                      Completed
                    </Badge>
                  </td>
                  <td>14 Oct, 2024</td>
                  <td>
                    <Button color="white" href="project_list">
                      View
                    </Button>
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </li>
  );
};
export default NotificationFive;

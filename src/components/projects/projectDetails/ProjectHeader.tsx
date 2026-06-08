import { ImagePath } from "@/constants";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Badge, Button, Col } from "reactstrap";

const ProjectHeader = () => {
  return (
    <Col xs="12">
      <div className="common-project-header common-space m-b-20">
        <div className="common-space">
          <div className="pe-sm-3">
            <h5>
              Dashboard
              <Badge color="light-warning" className="badge-light-warning ms-2">
                In Progress
              </Badge>
            </h5>
            <span className="c-o-light">Create a brand logo design for a admin.</span>
          </div>
          <div className="common-align">
            <div className="customers">
              <ul>
                <li className="d-inline-block">
                  <Image
                    className="img-40 rounded-circle"
                    src={`${ImagePath}/dashboard/user/10.jpg`}
                    alt="user"
                    width={110}
                    height={40}
                    unoptimized
                  />
                </li>
                <li className="d-inline-block">
                  <Image
                    className="img-40 rounded-circle"
                    src={`${ImagePath}/dashboard/user/11.jpg`}
                    alt="user"
                    width={110}
                    height={40}
                    unoptimized
                  />
                </li>
                <li className="d-inline-block">
                  <div className="common-circle bg-lighter-danger">A</div>
                </li>
                <li className="d-inline-block">
                  <Image
                    className="img-40 rounded-circle"
                    src={`${ImagePath}/dashboard/user/1.jpg`}
                    alt="user"
                    width={110}
                    height={40}
                    unoptimized
                  />
                </li>
                <li className="d-inline-block">
                  <div className="bg-lighter-dark common-circle">
                    <span className="f-w-500">9+</span>
                  </div>
                </li>
              </ul>
            </div>
            <h6>All tasks : 24</h6>
          </div>
        </div>
        <div className="common-align">
          <ul className="common-align">
            <li>
              <span>{"Create Date: "}</span>
              <SvgIcon iconId="vector-calendar" />
              <span>{"10 Jul, 2024 "}</span>
            </li>
            <li>
              <span>{"Due Date: "}</span>
              <SvgIcon iconId="vector-calendar" />
              <span>{"10 Aug, 2024 "}</span>
            </li>
          </ul>
          <Button color="primary">
            <i className="fa fa-plus"></i> Add Project
          </Button>
        </div>
      </div>
    </Col>
  );
};
export default ProjectHeader;

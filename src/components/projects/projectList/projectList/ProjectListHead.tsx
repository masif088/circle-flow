import { ProjectListHeadData } from "@/data/Projects";
import { WizardNavProps } from "@/types/forms";
import { Button, Card, Col, Nav, NavItem, NavLink } from "reactstrap";

export const ProjectListHead: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Col xs="12">
      <Card className="p-3">
        <div className="common-space project-tabs">
          <Nav className="nav-tabs border-tab">
            {ProjectListHeadData.map((data) => (
              <NavItem key={data.id}>
                <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
                  <i className={`fa ${data.icon}`}></i>
                  {data.title}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
          <Button color="primary" href={`projectcreate`}>
            <i className="fa fa-plus"></i>
            Add Project
          </Button>
        </div>
      </Card>
    </Col>
  );
};

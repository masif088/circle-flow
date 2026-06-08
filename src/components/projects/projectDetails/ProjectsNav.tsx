import { ProjectsNavData } from "@/data/Projects";
import { WizardNavProps } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import { Nav, NavItem, NavLink } from "reactstrap";

const ProjectsNav: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Nav className="sidebar-left-icons" id="add-product-pills-tab" pills>
      {ProjectsNavData.map((data) => (
        <NavItem key={data.id}>
          <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
            <div className="absolute-border"></div>
            <div className="nav-rounded">
              <div className="product-icons">
                <SvgIcon iconId={data.icon} />
              </div>
            </div>
            <div className="product-tab-content">
              <h6>{data.title}</h6>
            </div>
          </NavLink>
        </NavItem>
      ))}
    </Nav>
  );
};
export default ProjectsNav;

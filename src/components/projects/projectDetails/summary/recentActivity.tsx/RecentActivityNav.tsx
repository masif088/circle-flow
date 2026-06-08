import { RecentActivityNavData } from "@/data/Projects";
import { WizardNavProps } from "@/types/forms";
import { Nav, NavItem, NavLink } from "reactstrap";

const RecentActivityNav: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Nav className="schedule-wrapper" tabs>
      {RecentActivityNavData.map((data) => (
        <NavItem key={data.id}>
          <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
            <h6>{data.title}</h6>
            <span className="c-o-light">{data.number}</span>
          </NavLink>
        </NavItem>
      ))}
    </Nav>
  );
};
export default RecentActivityNav;

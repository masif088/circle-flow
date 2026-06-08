import { ScheduleDays } from "@/data/dashboard/Hr";
import { WizardNavProps } from "@/types/forms";
import { Nav, NavItem, NavLink } from "reactstrap";

const TodayScheduleNav: React.FC<WizardNavProps> = ({ activeCallBack, steps }) => {
  return (
    <Nav className="schedule-wrapper">
      {ScheduleDays.map((data) => (
        <NavItem key={data.id}>
          <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
            <h6>{data.title}</h6>
            <span className="f-w-400">0{data.id}</span>
          </NavLink>
        </NavItem>
      ))}
    </Nav>
  );
};
export default TodayScheduleNav;

import { CommonStatusHeaderType } from "@/types/projects";
import { Badge, CardHeader, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

const CommonStatusHeader: React.FC<CommonStatusHeaderType> = ({ title, number, color }) => {
  return (
    <CardHeader className={`card-no-border scope-light-${color}`}>
      <div className="common-space">
        <div className="common-align">
          <div className={`common-dot bg-${color}`}></div>
          <h6>{title}</h6>
          <Badge color="c-0-light" className="rounded-circle text-secondary">
            {number}
          </Badge>
        </div>
        <div className="card-header-right-icon">
          <UncontrolledDropdown className="icon-dropdown">
            <DropdownToggle color="transparent" className="dropdown-toggle p-0">
              <i className="icon-more-alt"></i>
            </DropdownToggle>
            <DropdownMenu>
              <DropdownItem>View Project</DropdownItem>
              <DropdownItem>Add Members</DropdownItem>
              <DropdownItem>Update Status</DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
      </div>
    </CardHeader>
  );
};
export default CommonStatusHeader;

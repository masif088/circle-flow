import { Href, Inbox } from "@/constants";
import { DraftEmailData, LabelNavItems, MailBoxSidebar } from "@/data/MailBox";
import { useAppSelector } from "@/redux/hooks";
import { MailBoxNavType } from "@/types/mailBox";
import SvgIcon from "@/utils/SvgIcon";
import { Badge, Nav, NavItem, NavLink } from "reactstrap";
import AddLabel from "./AddLabel";

const EmailNavMenu: React.FC<MailBoxNavType> = ({ navId, setNavId }) => {
  const { inboxEmail } = useAppSelector((state) => state.mailBox);
  const starBadges = inboxEmail.filter((data) => data.star === true && 1);

  return (
    <Nav pills className="main-menu email-category">
      {MailBoxSidebar.map((data, i) => (
        <NavItem key={i}>
          <NavLink className={`${navId === data.id ? "active" : ""}`} onClick={() => setNavId(data.id)}>
            <SvgIcon className={`stroke-icon`} iconId={data.icon} />
            <div>
              {data.title}
              {data.badge && (
                <Badge color="light-primary">
                  {data.title === Inbox
                    ? inboxEmail.length
                    : data.title === "Draft"
                    ? DraftEmailData.length
                    : starBadges.length}
                </Badge>
              )}
            </div>
          </NavLink>
        </NavItem>
      ))}
      <NavItem>
        <ul>
          {LabelNavItems.map((item) => (
            <li key={item.label}>
              <a href={Href}>
                <SvgIcon className={`stroke-icon stroke-${item.color}`} iconId="pintag" />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </NavItem>
      <AddLabel />
    </Nav>
  );
};

export default EmailNavMenu;

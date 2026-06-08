import { Href } from "@/constants";
import { ContactNavItems } from "@/data/Contacts";
import { LeftContactAsideProps } from "@/types/contact";
import { Nav, NavItem } from "reactstrap";
import AddContact from "./contactModals/addContact";
import CategoryModal from "./contactModals/categoryModal";

export default function ContactNav({ activeTab, setActiveTab, changeTab }: LeftContactAsideProps) {
  const tabClick = (id: number) => {
    setActiveTab(id);
    changeTab(id);
  };
  return (
    <Nav className="main-menu contact-options">
      <NavItem>
        <AddContact />
      </NavItem>
      <NavItem>
        <CategoryModal />
        <ul>
          <NavItem>
            <span className="main-title">
              <i className="icofont icofont-filter"></i> Filter By
            </span>
          </NavItem>
          {ContactNavItems.map((item) => (
            <li key={item.id}>
              <a href={Href} className={activeTab === item.id ? "active" : ""} onClick={() => tabClick(item.id)}>
                <span className="title">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </NavItem>
    </Nav>
  );
}

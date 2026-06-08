import { SocialNavList } from "@/data/SocialApp";
import { SocialAppCallBackType } from "@/types/socialApp";
import Link from "next/link";
import { useState } from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const NavBarMain: React.FC<SocialAppCallBackType> = ({ callback }) => {
  const [activeTab, setActiveTab] = useState(1);
  const tabHandler = (id: number) => {
    setActiveTab(id);
    callback(id);
  };

  return (
    <Nav className="border-tab nav-tabs tabs-scoial m-0 border-0">
      {SocialNavList.map((data, index) =>
        data.userProfile ? (
          <NavItem key={index}>
            <div className="user-designation" />
            <div className="title">
              <Link href={`applications/social-app`}>ElANA</Link>
            </div>
            <div className="desc mt-2">general manager</div>
          </NavItem>
        ) : (
          <NavItem key={index}>
            <NavLink className={activeTab === data.id ? "active" : ""} onClick={() => tabHandler(data.id)}>
              {data.title}
            </NavLink>
          </NavItem>
        )
      )}
    </Nav>
  );
};

export default NavBarMain;

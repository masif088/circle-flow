import { NavList } from "@/data/SearchResult";
import { SearchTabsPropsType } from "@/types/searchResult";
import { useState } from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const SearchTabs: React.FC<SearchTabsPropsType> = ({ callbackActive, activeTabValue }) => {
  const [activeTab, setActiveTab] = useState(activeTabValue);
  const handleTab = (id: number | undefined) => {
    if (id) {
      setActiveTab(id);
      callbackActive(id);
    }
  };

  return (
    <div className="text-center">
      <Nav tabs className="search-list">
        {NavList.map((data, index) => (
          <NavItem key={index}>
            <NavLink className={`${activeTab === index + 1 ? "active" : ""}`} onClick={() => handleTab(data.id)}>
              {data.icon}
              {data.title}
            </NavLink>
            <div className="material-border"></div>
          </NavItem>
        ))}
      </Nav>
    </div>
  );
};
export default SearchTabs;

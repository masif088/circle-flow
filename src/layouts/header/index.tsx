"use client";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import { Row } from "reactstrap";
import RightHeader from "./widgets";
import NotificationSlider from "./widgets/NotificationSlider";
import SidebarLogo from "./widgets/SidebarLogo";
import SearchBar from "./widgets/searchBar";

const Header = () => {
  const { sideBarToggle, isSearchBarOpen } = useSelector((state: RootState) => state.layout);

  return (
    <div className={`page-header  ${sideBarToggle ? "close_icon" : ""}`} id="page-header">
      <Row className={`${isSearchBarOpen ? "open" : ""} header-wrapper m-0`}>
        <SearchBar />
        <SidebarLogo />
        <NotificationSlider />
        <RightHeader />
      </Row>
    </div>
  );
};

export default Header;

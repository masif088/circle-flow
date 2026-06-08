import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setIsSearchBarOpen, setSearchClass } from "@/redux/reducers/layouts/layoutSlice";
import { RootState } from "@/redux/store";
import SvgIcon from "@/utils/SvgIcon";
import { Col } from "reactstrap";
import Language from "./Language";
import MaximizeScreen from "./MaximizeScreen";
import MoonLight from "./MoonLight";
import Notification from "./Notification";
import Profile from "./Profile";
import Bookmark from "./bookmark";
import Cart from "./cart";

const RightHeader = () => {
  const dispatch = useAppDispatch();
  const { isSearchBarOpen, searchClass } = useAppSelector((state: RootState) => state.layout);

  const handleSearch = () => {
    dispatch(setSearchClass(!searchClass));
    dispatch(setIsSearchBarOpen(!isSearchBarOpen));
  };

  return (
    <Col xxl={7} xl={6} md={7} xs={8} className="nav-right pull-right right-header p-0 ms-auto">
      <ul className="nav-menus">
        <Language />
        <MaximizeScreen />
        <li>
          <span className="header-search">
            <SvgIcon onClick={handleSearch} iconId="search" />
          </span>
        </li>
        <Bookmark />
        <MoonLight />
        <Cart />
        <Notification />
        <Profile />
      </ul>
    </Col>
  );
};

export default RightHeader;

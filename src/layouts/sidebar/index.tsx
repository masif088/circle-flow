import ConfigDB from "@/config/themeConfig";
import { Back, DefaultRoute, ImagePath, Pinned } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { scrollToLeft, scrollToRight } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { RootState } from "@/redux/store";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "react-feather";
import { useSelector } from "react-redux";
import SimpleBar from "simplebar-react";
import LogoWrapper from "./widgets/LogoWrapper";
import MenuList from "./widgets/menuList";

const Sidebar = () => {
  const { pinedMenu } = useAppSelector((state) => state.layout);
  const { margin } = useAppSelector((state) => state.themeCustomizer);
  const { sideBarToggle } = useSelector((state: RootState) => state.layout);
  const sidebarIconType = useAppSelector((state) => state.themeCustomizer.sideBarIconType);
  const sideBarIcon = sidebarIconType || ConfigDB.settings.sidebar.iconType;
  const dispatch = useAppDispatch();

  return (
    <div className={`sidebar-wrapper ${sideBarToggle ? "close_icon" : ""}`} data-sidebar-layout={`${sideBarIcon}-svg`}>
      <div>
        <LogoWrapper />
        <nav className="sidebar-main">
          <div
            className={`left-arrow ${margin >= 0 ? "disabled" : ""}`}
            onClick={() => dispatch(scrollToLeft())}
            id="left-arrow"
          >
            <ArrowLeft />
          </div>
          <div id="sidebar-menu">
            <ul
              className="sidebar-links custom-scrollbar"
              id="simple-bar"
              style={{ position: "inherit", marginLeft: margin + "px" }}
            >
              <SimpleBar style={{ width: "100%"}}>
                <li className="back-btn">
                  <Link href={DefaultRoute}>
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/logo/logo-icon.png`}
                      alt="logo-icon"
                      width={35}
                      height={35}
                      unoptimized
                    />
                  </Link>
                  <div className="mobile-back text-end">
                    <span>{Back}</span>
                    <i className="fa fa-angle-right ps-2" />
                  </div>
                </li>
                <li className={`pin-title sidebar-main-title ${pinedMenu.length > 0 ? "show" : ""}`}>
                  <div>
                    <h6>{Pinned}</h6>
                  </div>
                </li>
                <MenuList />
              </SimpleBar>
            </ul>
          </div>
          <div
            className={`right-arrow ${margin <= -4000 ? "disabled" : ""}`}
            onClick={() => dispatch(scrollToRight())}
            id="right-arrow"
          >
            <ArrowRight />
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;

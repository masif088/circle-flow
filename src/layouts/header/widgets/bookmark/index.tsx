"use client";
import { AddNewBookmark, BookmarkTitle, Href } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { bookmarkToggle } from "@/redux/reducers/layouts/layoutSlice";
import SvgIcon from "@/utils/SvgIcon";
import { Button } from "reactstrap";
import BackSide from "./Back";
import FrontSide from "./Front";

const Bookmark = () => {
  const dispatch = useAppDispatch();
  const bookmarkToggleClass = useAppSelector((store) => store.layout.bookmarkToggle);

  return (
    <li className="onhover-dropdown">
      <div className="notification-box">
        <SvgIcon iconId="star" />
      </div>
      <div className="onhover-show-div bookmark-flip">
        <div className="flip-card">
          <div className={`flip-card-inner ${bookmarkToggleClass}`}>
            <div className="front">
              <h6 className="f-18 mb-0 dropdown-title">{BookmarkTitle}</h6>
              <ul className="bookmark-dropdown">
                <FrontSide />
                <li className="text-center pb-0">
                  <Button
                    color="primary"
                    className="flip-btn f-w-700 w-100"
                    href={Href}
                    onClick={() => dispatch(bookmarkToggle("flipped"))}
                  >
                    {AddNewBookmark}
                  </Button>
                </li>
              </ul>
            </div>
            <BackSide />
          </div>
        </div>
      </div>
    </li>
  );
};

export default Bookmark;

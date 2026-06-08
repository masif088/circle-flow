import { Href, NewBookmark, Tags } from "@/constants";
import { BookmarkSideData, BookmarkTagData } from "@/data/Bookmark";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setAddModal, setTagModal, updateActiveTabs } from "@/redux/reducers/BookmarkSlice";
import { Bookmark, PlusCircle } from "react-feather";
import { Badge, Button, Nav, NavItem } from "reactstrap";
import BookmarkModal from "./ModalBookMark";
import ModalTag from "./ModalTag";

const NavTab = () => {
  const { activeTabs, bookMarkList } = useAppSelector((state) => state.bookmark);
  const dispatch = useAppDispatch();
  const onHandleClick = (id: string) => {
    dispatch(updateActiveTabs(id));
  };

  return (
    <Nav className="main-menu">
      <NavItem>
        <Button
          color="transparent"
          className="button-primary d-block w-100 btn-mail"
          onClick={() => dispatch(setAddModal())}
        >
          <Bookmark className="me-2" />
          {NewBookmark}
          <BookmarkModal />
        </Button>
      </NavItem>
      <NavItem>
        <ul>
          <li>
            <span className="main-title">
              <i className="icofont icofont-filter" />
              {"Filter By"}
            </span>
          </li>
          {BookmarkSideData.map((data, index) => (
            <li key={index}>
              <a
                className={`show ${activeTabs === data.value ? "active" : ""}`}
                onClick={() => onHandleClick(data.value)}
                href={Href}
              >
                <span className="title">
                  {data.title} {data.title === "Favorites" && `(${bookMarkList.length})`}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </NavItem>
      <li>
        <hr />
      </li>
      <li>
        <span className="main-title">
          {Tags}
          <span className="pull-right" onClick={() => dispatch(setTagModal())}>
            <a href={Href}>
              <PlusCircle />
            </a>
          </span>
        </span>
        <ul className="tag-names">
          {BookmarkTagData.map((data, index) => (
            <li key={index}>
              <Badge color="secondary" className="title">
                {data.title}
              </Badge>
            </li>
          ))}
        </ul>
      </li>
      <ModalTag />
    </Nav>
  );
};

export default NavTab;

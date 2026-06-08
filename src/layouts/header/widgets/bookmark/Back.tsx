import { Back, Href } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  bookmarkToggle,
  rebuildSearchItems,
  setFlip,
  toggleBookmarkInMenu,
} from "@/redux/reducers/layouts/layoutSlice";
import { BookmarkedItems } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";
import { useEffect, useState } from "react";
import { Button, Input } from "reactstrap";

const BookmarkBack = () => {
  const dispatch = useAppDispatch();
  const searchedArray = useAppSelector((state) => state.layout.linkItemsArray);
  const [searchWord, setSearchWord] = useState<string>("");

  useEffect(() => {
    dispatch(rebuildSearchItems(""));
  }, [dispatch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchKey = e.target.value;
    setSearchWord(searchKey);
    dispatch(rebuildSearchItems(searchKey));
  };

  const handleBackButton = () => {
    dispatch(setFlip());
    setSearchWord("");
    dispatch(bookmarkToggle(""));
    dispatch(rebuildSearchItems(''));
  };

  const handleBookmarkClick = (path: string) => {
    dispatch(toggleBookmarkInMenu(path));
    dispatch(rebuildSearchItems(searchWord));
  };

  return (
    <div className="back">
      <ul>
        <li>
          <div className="bookmark-dropdown flip-back-content">
            <Input placeholder="search..." onChange={handleSearch} value={searchWord} autoFocus />
            <div className={`p-2 rounded bg-white ${searchWord ? "is-open" : ""} custom-scrollbar`}>
              {searchedArray?.map((item: BookmarkedItems, i: number) => (
                <div key={i} className="d-flex align-items-center justify-content-between p-2 border-bottom">
                  <div className="d-flex align-items-center gap-2">
                    <div className="rounded-circle bg-light d-flex align-items-center justify-content-center">
                      <SvgIcon iconId={`stroke-${item.icon}`} />
                    </div>
                    <span>{item.title}</span>
                  </div>
                  <i
                    onClick={() => handleBookmarkClick(item.url ?? "")}
                    className={`fa icon-star ${item.bookmark ? "fa-star text-warning" : "fa-star-o text-muted"}`}
                  ></i>
                </div>
              ))}
              {!searchedArray?.length && searchWord !== "" && (
                <div className="p-3 text-center rounded text-muted">
                  <div className="fw-semibold">Opps!! There are no result found.</div>
                </div>
              )}
            </div>
          </div>
        </li>
        <li>
          <Button
            color="primary"
            className="f-w-700 d-block flip-back w-100"
            href={Href}
            onClick={handleBackButton}
            id="flip-back"
          >
            {Back}
          </Button>
        </li>
      </ul>
    </div>
  );
};

export default BookmarkBack;

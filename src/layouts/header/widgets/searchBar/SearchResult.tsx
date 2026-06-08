import ConfigDB from "@/config/themeConfig";
import { SearchListProps } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";
import SearchNotFoundClass from "./SearchNotFound";

const SearchResults: React.FC<SearchListProps> = ({ searchedArray, setSearchedWord, searchedWord, onItemClick }) => {
  const sideBarIcon = ConfigDB.settings.sidebar.iconType;
  const handleSearch = () => {
    setSearchedWord("");
    if (onItemClick) onItemClick();
  };
  return (
    <Fragment>
      <div className={`Typeahead-menu custom-scrollbar ${searchedWord !== "" ? "is-open" : ""}`} id="search-outer">
        <div className="header-search-suggestion custom-scrollbar">
          {searchedArray?.map((item, index) => (
            <Link key={index} href={item.url || ""} onClick={() => handleSearch()}>
              <div className="ProfileCard u-cf">
                <div className="ProfileCard-details">
                  <div className="ProfileCard-realName">
                    <span className="realname w-100 d-flex justify-content-start gap-2">
                      <SvgIcon iconId={`${sideBarIcon}-${item.icon}`} />
                      {item.title}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      {searchedArray?.length == 0 && searchedWord !== "" && <SearchNotFoundClass />}
    </Fragment>
  );
};

export default SearchResults;

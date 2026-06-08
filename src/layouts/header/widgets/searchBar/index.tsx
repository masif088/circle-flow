import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { rebuildSearchItems, setIsSearchBarOpen, setSearchClass } from "@/redux/reducers/layouts/layoutSlice";
import { RootState } from "@/redux/store";
import { useEffect, useState } from "react";
import { X } from "react-feather";
import { Col, Form, FormGroup, Input } from "reactstrap";
import SearchResults from "./SearchResult";

const SearchBar = () => {
  const dispatch = useAppDispatch();
  const [searchedWord, setSearchedWord] = useState<string>("");
  const { isSearchBarOpen, searchClass, linkItemsArray } = useAppSelector((state: RootState) => state.layout);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchKey = e.target.value;
    setSearchedWord(searchKey);
    dispatch(rebuildSearchItems(searchKey));
  };

  useEffect(() => {
    if (searchedWord == "") {
      dispatch(rebuildSearchItems(""));
      document.body.classList.remove("offcanvas");
    } else {
      document.body.classList.add("offcanvas");
    }
  }, [searchedWord, isSearchBarOpen, dispatch]);

  const handleItemClick = () => {
    setSearchedWord("");
    dispatch(rebuildSearchItems(""));
    document.body.classList.remove("offcanvas");
    dispatch(setIsSearchBarOpen(!isSearchBarOpen));
  };

  const closeSearch = () => {
    setSearchedWord("");
    dispatch(rebuildSearchItems(""));
    dispatch(setSearchClass(!searchClass));
    dispatch(setIsSearchBarOpen(!isSearchBarOpen));
    document.body.classList.remove("offcanvas");
  };

  return (
    <Form className={`form-inline search-full ${isSearchBarOpen ? "open" : ""}`}>
      <Col>
        <FormGroup className="form-group w-100">
          <div className="Typeahead Typeahead--twitterUsers">
            <div className="u-posRelative">
              <Input
                plaintext
                className="w-100"
                placeholder="Type to Search .."
                name="q"
                autoFocus
                value={searchedWord}
                onChange={handleSearch}
              />

              <div className="Typeahead-spinner" role="status">
                <span className="sr-only">Loading...</span>
              </div>

              <X className="close-search" onClick={closeSearch} />
            </div>

            <SearchResults
              searchedArray={linkItemsArray ?? []}
              setSearchedWord={setSearchedWord}
              searchedWord={searchedWord}
              onItemClick={handleItemClick}
            />
          </div>
        </FormGroup>
      </Col>
    </Form>
  );
};

export default SearchBar;

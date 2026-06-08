import SearchNotFoundClass from "@/components/shared/searchNotFound/SearchNotFoundClass";
import { Href, ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setBookmark,
  setBookMarkList,
  setEditModal,
  setEditRow,
  setRemoveBookmark,
} from "@/redux/reducers/BookmarkSlice";
import { BookMarkData } from "@/types/bookmarks";
import Image from "next/image";
import { useEffect } from "react";
import { Card, Col, Row } from "reactstrap";
import SweetAlert from "sweetalert2";
import Description from "../Description";

const FavBookmarkList = () => {
  const { bookmark, bookMarkList } = useAppSelector((state) => state.bookmark);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const updatedList = bookmark.filter((data) => data.fillStar === true);
    dispatch(setBookMarkList(updatedList));
  }, [bookmark, dispatch]);

  const removeFromFavorite = (item: BookMarkData) => {
    const updatedBookMark = bookmark.map((data) => (data.id === item.id ? { ...data, fillStar: false } : data));
    dispatch(setBookmark(updatedBookMark));
  };

  const onHandleClick = (data: BookMarkData) => {
    dispatch(setEditModal());
    dispatch(setEditRow(data));
  };

  const removeFromBookmark = (bookmarkId: number) => {
    SweetAlert.fire({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this imaginary file!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ok",
      cancelButtonText: "cancel",
      reverseButtons: true,
    }).then((result) => {
      if (result.value) {
        dispatch(setRemoveBookmark(bookmarkId));
        SweetAlert.fire("Deleted!", "Your file has been deleted.", "success");
      } else {
        SweetAlert.fire("Your imaginary file is safe!");
      }
    });
  };

  return (
    <Row>
      {bookMarkList.length > 0 ? (
        bookMarkList.map((myBookData: BookMarkData) => (
          <Col xxl="3" md="4" className="col-ed-4" key={myBookData.id}>
            <Card className="card-with-border bookmark-card o-hidden">
              <div className="details-website">
                <Image
                  width={268}
                  height={178}
                  className="img-fluid"
                  src={`${ImagePath}/${myBookData.image}`}
                  alt="Image"
                  unoptimized
                />
                <div className={`favourite-icon favourite_0 ${myBookData.fillStar ? "favourite" : ""}`}>
                  <a href={Href}>
                    <i className="fa fa-star" onClick={() => removeFromFavorite(myBookData)}></i>
                  </a>
                </div>
                <Description data={myBookData} onHandleClick={onHandleClick} removeFromBookmark={removeFromBookmark} />
              </div>
            </Card>
          </Col>
        ))
      ) : (
        <SearchNotFoundClass word="Bookmark" />
      )}
    </Row>
  );
};
export default FavBookmarkList;

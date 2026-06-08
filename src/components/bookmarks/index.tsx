import React from "react";
import { Card, CardHeader, Col, TabContent, TabPane, CardBody, Row } from "reactstrap";
import CreatedByMeBookmark from "./bookmarkTabs/createdByMe";
import FavouritesBookmark from "./bookmarkTabs/favourites";
import ViewBookmark from "./ViewBookmarks";
import { SharedWithMe } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import MyBookmarkTab from "./bookmarkTabs/MyBookmarkTab";
import EditBookmarkModal from "./bookmarkTabs/EditBookmark";
import SearchNotFoundClass from "../shared/searchNotFound/SearchNotFoundClass";

const Bookmark = () => {
  const { activeTabs } = useAppSelector((state) => state.bookmark);

  return (
    <Col xxl="9" md="12" className="box-col-12">
      <div className="email-right-aside bookmark-tabcontent">
        <Card className="email-body radius-left">
          <div className="ps-0">
            <TabContent activeTab={activeTabs}>
              <CreatedByMeBookmark />
              <FavouritesBookmark />
              <TabPane tabId="3">
                <Card className="mb-0">
                  <CardHeader className="d-flex">
                    <h5 className="mb-0">{SharedWithMe}</h5>
                    <ViewBookmark />
                  </CardHeader>
                  <CardBody>
                    <div className={`details-bookmark text-center`}>
                      <Row id="bookmarkData">
                        <SearchNotFoundClass word="Bookmark" />
                      </Row>
                    </div>
                  </CardBody>
                </Card>
              </TabPane>
              <MyBookmarkTab />
              <EditBookmarkModal />
            </TabContent>
          </div>
        </Card>
      </div>
    </Col>
  );
};

export default Bookmark;

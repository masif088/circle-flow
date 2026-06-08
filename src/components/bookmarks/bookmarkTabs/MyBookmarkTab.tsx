import { Card, CardBody, CardHeader, TabPane } from "reactstrap";
import { MyBookmark } from "@/constants";
import ViewBookmark from "../ViewBookmarks";
import BookmarkList from "./createdByMe/BookmarkList";
import { useAppSelector } from "@/redux/hooks";

const MyBookmarkTab = () => {
  const { gridView } = useAppSelector((state) => state.bookmark);
  return (
    <TabPane tabId="4">
      <Card className="mb-0">
        <CardHeader className="d-flex">
          <h5 className="mb-0">{MyBookmark}</h5>
          <ViewBookmark />
        </CardHeader>
        <CardBody>
          <div className={`details-bookmark text-center ${gridView ? "" : "list-bookmark"}`}>
            <BookmarkList />
          </div>
        </CardBody>
      </Card>
    </TabPane>
  );
};

export default MyBookmarkTab;

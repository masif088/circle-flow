import { CreatedByMe } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { Card, CardBody, CardHeader, TabPane } from "reactstrap";
import ViewBookmark from "../../ViewBookmarks";
import BookmarkList from "./BookmarkList";

const CreatedByMeBookmark = () => {
  const { gridView } = useAppSelector((state) => state.bookmark);

  return (
    <TabPane tabId="1">
      <Card className="mb-0">
        <CardHeader className="d-flex">
          <h6 className="mb-0">{CreatedByMe}</h6>
          <ViewBookmark />
        </CardHeader>
        <CardBody className="pb-0">
          <div className={`details-bookmark text-center ${!gridView ? "list-bookmark" : ""}`}>
            <BookmarkList />
          </div>
        </CardBody>
      </Card>
    </TabPane>
  );
};

export default CreatedByMeBookmark;

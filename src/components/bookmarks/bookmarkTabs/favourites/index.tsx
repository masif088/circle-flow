import { Card, CardBody, CardHeader, TabPane } from "reactstrap";
import { Favourites } from "@/constants";
import ViewBookmark from "../../ViewBookmarks";
import { useAppSelector } from "@/redux/hooks";
import FavBookmarkList from "./FavBookmarkList";

const FavouritesBookmark = () => {
  const { gridView } = useAppSelector((state) => state.bookmark);
  return (
    <TabPane tabId="2">
      <Card className="mb-0">
        <CardHeader className="d-flex">
          <h4 className="mb-0">{Favourites}</h4>
          <ViewBookmark />
        </CardHeader>
        <CardBody>
          <div className={`details-bookmark text-center ${gridView ? "" : "list-bookmark"}`}>
            <FavBookmarkList />
          </div>
        </CardBody>
      </Card>
    </TabPane>
  );
};

export default FavouritesBookmark;

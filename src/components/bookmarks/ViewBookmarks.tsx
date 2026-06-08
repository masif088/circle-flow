import { Href } from "@/constants";
import { useAppDispatch } from "@/redux/hooks";
import { setGridView } from "@/redux/reducers/BookmarkSlice";
import { Grid, List } from "react-feather";

const ViewBookmark = () => {
  const dispatch = useAppDispatch();
  const gridBookmark = () => dispatch(setGridView(true));
  const listBookmark = () => dispatch(setGridView(false));

  return (
    <ul>
      <li>
        <a className="grid-bookmark-view" href={Href}>
          <Grid onClick={gridBookmark} />
        </a>
      </li>
      <li>
        <a className="list-layout-view" href={Href}>
          <List onClick={listBookmark} />
        </a>
      </li>
    </ul>
  );
};
export default ViewBookmark;

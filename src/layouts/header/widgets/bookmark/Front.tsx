import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { initializeBookmarks } from "@/redux/reducers/layouts/layoutSlice";
import { MenuItem } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Col, Row } from "reactstrap";

const FrontSide = () => {
  const dispatch = useAppDispatch();
  const bookmarkData = useAppSelector((store) => store.layout.bookmarkedLinks);
  const router = useRouter();

  useEffect(() => {
    dispatch(initializeBookmarks());
  }, [dispatch]);

  return (
    <li className="custom-scrollbar">
      <Row>
        {bookmarkData?.map((item: MenuItem, i: number) => (
          <Col xs="4" className="text-center" key={i}>
            <div className="bookmark-content" onClick={() => router.push(`/${item.path || item.pathName}`)}>
              <div className="bookmark-icon">{item.icon && <SvgIcon iconId={`stroke-${item.icon}`} />}</div>
              <span>{item.name || item.title}</span>
            </div>
          </Col>
        ))}
      </Row>
    </li>
  );
};

export default FrontSide;

import { BookmarkFilter, ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setBookmarkFilter } from "@/redux/reducers/BookmarkSlice";
import Image from "next/image";
import { Button, Card, CardBody, Col } from "reactstrap";
import NavTab from "./NavTab";

const SideBar = () => {
  const { bookmarkFilter } = useAppSelector((state) => state.bookmark);
  const dispatch = useAppDispatch();

  return (
    <Col xxl="3" className="box-col-6">
      <div className="md-sidebar">
        <Button tag="a" color="primary" className="md-sidebar-toggle" onClick={() => dispatch(setBookmarkFilter())}>
          {BookmarkFilter}
        </Button>
        <div className={`md-sidebar-aside job-left-aside ${bookmarkFilter ? "open" : ""}`}>
          <div className="email-left-aside">
            <Card>
              <CardBody className="custom-scrollbar">
                <div className="email-app-sidebar left-bookmark">
                  <div className="common-flex align-items-cente">
                    <div className="media-size-email">
                      <Image
                        width={50}
                        height={52}
                        className="me-3 rounded-circle"
                        src={`${ImagePath}/user/user.png`}
                        alt="user"
                        unoptimized
                      />
                    </div>
                    <div className="flex-grow-1">
                      <h6>WILLIAM C. JENNINGS</h6>
                      <p>Markjecno@gmail.com</p>
                    </div>
                  </div>
                  <NavTab />
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default SideBar;

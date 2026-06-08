import { AllAbout, Href } from "@/constants";
import { SearchTabList } from "@/data/SearchResult";
import Link from "next/link";
import { Col, Row } from "reactstrap";
import PagesSort from "./Pages";

const VideoTabs = () => {
  return (
    <Row className="g-xxl-3 g-4">
      <Col xxl="6" className="box-col-12">
        <h6 className="my-2">{AllAbout}</h6>
        {SearchTabList.slice(0, 3).map((item) => (
          <div className="d-flex info-block" key={item.id}>
            <iframe className="me-3" width="200" height="100" src={item.videoLink} title="videos"></iframe>
            <div className="flex-grow-1">
              <Link href={Href}>{item.url}</Link>
              <h6>{item.title}</h6>
              <div className="star-ratings">
                <ul className="search-info">
                  <li>{item.star}</li>
                  <li>{item.vote}</li>
                  <li>{item.news}</li>
                </ul>
              </div>
            </div>
          </div>
        ))}
      </Col>
      <Col xxl="6" className="box-col-12">
        <h6 className="my-2">{AllAbout}</h6>
        {SearchTabList.slice(1, 4).map((item) => (
          <div className="d-flex info-block" key={item.id}>
            <iframe className="me-3" width="200" height="100" src={item.videoLink} title="videos"></iframe>
            <div className="flex-grow-1">
              <Link href={Href}>{item.url}</Link>
              <h6>{item.title}</h6>
              <div className="star-ratings">
                <ul className="search-info">
                  <li>{item.star}</li>
                  <li>{item.vote}</li>
                  <li>{item.news}</li>
                </ul>
              </div>
            </div>
          </div>
        ))}
      </Col>
      <PagesSort pageClass="end" />
    </Row>
  );
};
export default VideoTabs;

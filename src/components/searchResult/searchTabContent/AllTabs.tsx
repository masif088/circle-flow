import { Href, ImagePath, SearchPixelStrap } from "@/constants";
import { AudioList, SearchTabList } from "@/data/SearchResult";
import Image from "next/image";
import Link from "next/link";
import { Card, Col, Row } from "reactstrap";
import InformationCommon from "./common/InformationCommon";
import PagesSort from "./Pages";

const AllTabs = () => {
  return (
    <Row>
      <Col xxl="8" xl="6" className="box-col-6">
        <h6 className="mb-2">{SearchPixelStrap}</h6>
        {SearchTabList.map((item, i) => (
          <InformationCommon item={item} key={i} />
        ))}
      </Col>
      <Col xxl="4" xl="6" className="box-col-6 mt-4">
        <Card className="o-hidden">
          <div className="blog-box blog-shadow">
            <Image
              className="img-fluid w-100"
              src={`${ImagePath}/blog/blog.jpg`}
              alt="blogImage"
              width={100}
              height={100}
              unoptimized
            />
            <div className="blog-details">
              <p>25 July 2024</p>
              <h4>An Exploration of the Most Entertaining Cities on Earth.</h4>
              <ul className="blog-social">
                <li>
                  <i className="icofont icofont-user"></i>William C. Jennings
                </li>
                <li>
                  <i className="icofont icofont-thumbs-up"></i>02 Hits
                </li>
              </ul>
            </div>
          </div>
        </Card>
        <Row className="g-3">
          {AudioList.map((item) => (
            <Col sm="6" className="xl-100" key={item.id}>
              <div className="audio-card">
                <div className="audio-image">
                  <Image
                    className="img-fluid"
                    src={`${ImagePath}/${item.image}`}
                    alt={item.title}
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
                <div className="audio-content">
                  <div className="flex-grow-1">
                    <h6>{item.title}</h6>
                    <span>{item.subtitle}</span>
                  </div>
                  <div className="flex-shrink-0">
                    <i className="fa fa-circle-play"></i>
                    <i className="fa fa-heart"></i>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
        <div className="info-block m-t-20">
          <iframe width="100" height="100" src="https://www.youtube.com/embed/CJnfAXlBRTE"></iframe>
          <div className="flex-grow-1">
            <Link href={Href}>https://themeforest.net/user/pixelstrap/portfolio</Link>
            <h6>Utilize HTML, CSS, JavaScript, and UX design to create a to-do list.</h6>
            <div className="star-ratings">
              <ul className="search-info">
                <li>3 stars</li>
                <li>590 votes</li>
                <li>Theme</li>
              </ul>
            </div>
          </div>
        </div>
      </Col>
      <PagesSort pageClass="end" />
    </Row>
  );
};
export default AllTabs;

import { ImagePath } from "@/constants";
import { BlogBoxListData } from "@/data/Blog";
import Image from "next/image";
import { Card, Col, Row } from "reactstrap";

const BlogBoxList = () => {
  return (
    <Col xl="6" className="set-col-12 box-col-12">
      {BlogBoxListData.map((data) => (
        <Card key={data.id}>
          <Row className="blog-box blog-list">
            <Col sm="5">
              <Image
                className="img-fluid sm-100-w common-img-size"
                src={`${ImagePath}/blog/blog-${data.src}`}
                alt={data.src}
                width={100}
                height={100}
                unoptimized
              />
            </Col>
            <Col sm="7">
              <div className="blog-details">
                <div className="blog-date">
                  <span>{data.date}</span> {"January 2024"}
                </div>
                <h6>{data.text}</h6>
                <div className="blog-bottom-content">
                  <ul className="blog-social">
                    <li>{"by: Admin"}</li>
                    <li>{data.hits}</li>
                  </ul>
                  <hr />
                  <p className="mt-0">{data.description}</p>
                </div>
              </div>
            </Col>
          </Row>
        </Card>
      ))}
    </Col>
  );
};

export default BlogBoxList;

import { ImagePath } from "@/constants";
import { CoursesListData } from "@/data/Courses";
import Image from "next/image";
import { Card, Col, Row } from "reactstrap";

const BlogBoxList = () => {
  return (
    <>
      {CoursesListData.map((data) => (
        <Col xl="12" key={data.id}>
          <Card>
            <Row className="blog-box blog-list">
              <Col sm="5">
                <Image
                  className="img-fluid sm-100-w common-img-size"
                  src={`${ImagePath}/faq/${data.image}`}
                  alt={data.image}
                  width={100}
                  height={100}
                  unoptimized
                />
              </Col>
              <Col sm="7">
                <div className="blog-details">
                  <div className="blog-date">
                    <span>{data.date}</span> {data.month}
                  </div>
                  <h6>{data.title}</h6>
                  <div>
                    <ul className="blog-social simple-list flex-row">
                      <li>{data.by}</li>
                      <li>{data.hits}</li>
                    </ul>
                    <hr />
                    <p className="mt-0">{data.paragraph}</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      ))}
    </>
  );
};
export default BlogBoxList;

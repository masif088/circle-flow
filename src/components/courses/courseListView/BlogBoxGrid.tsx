import { ImagePath } from "@/constants";
import { CoursesGridData } from "@/data/Courses";
import Image from "next/image";
import { Card, Col } from "reactstrap";

const BlogBoxGrid = () => {
  return (
    <>
      {CoursesGridData.map((item) => (
        <Col xl="4" sm="6" className="box-col-6" key={item.id}>
          <Card>
            <div className="blog-box blog-grid text-center product-box">
              <div className="product-img">
                <Image
                  className="img-fluid top-radius-blog"
                  src={`${ImagePath}/faq/${item.path}`}
                  alt={item.path}
                  width={100}
                  height={100}
                  unoptimized
                />
                <div className="product-hover">
                  <ul>
                    <li>
                      <i className="icon-link"></i>
                    </li>
                    <li>
                      <i className="icon-import"></i>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="blog-details-main">
                <ul className="blog-social justify-content-center">
                  <li>{item.date}</li>
                  <li>{"by: Admin"}</li>
                  <li>{"0 Hits"}</li>
                </ul>
                <hr />
                <p className="blog-bottom-details">{item.content}</p>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </>
  );
};
export default BlogBoxGrid;

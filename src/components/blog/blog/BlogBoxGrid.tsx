import { ImagePath } from "@/constants";
import { BlogBoxGridData } from "@/data/Blog";
import Image from "next/image";
import { Card, Col } from "reactstrap";

const BlogBoxGrid = () => {
  return (
    <>
      {BlogBoxGridData.map((item, index) => (
        <Col md="6" xxl="3" className={`box-col-6`} key={index}>
          <Card>
            <div className="blog-box blog-grid text-center">
              <Image
                className="img-fluid top-radius-blog common-img-size"
                src={`${ImagePath}/blog/blog-${item.image}`}
                alt={item.image}
                width={100}
                height={100}
                unoptimized
              />
              <div className="blog-details-main">
                <ul className="blog-social">
                  <li>{"9 April 2024"}</li>
                  <li>{"by: Admin"}</li>
                  <li> {"0 Hits"}</li>
                </ul>
                <hr />
                <h6 className="blog-bottom-details">{item.text}</h6>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default BlogBoxGrid;

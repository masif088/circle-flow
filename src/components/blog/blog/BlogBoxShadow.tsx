import { ImagePath } from "@/constants";
import { BlogBoxShadowList } from "@/data/Blog";
import Image from "next/image";
import { Card, Col } from "reactstrap";

const BlogBoxShadow = () => {
  return (
    <Col xl="6" className="set-col-12 box-col-12">
      <Card>
        <div className="blog-box blog-shadow">
          <Image
            className="img-fluid common-img-size"
            src={`${ImagePath}/blog/blog.jpg`}
            alt="blog"
            width={100}
            height={100}
            unoptimized
          />
          <div className="blog-details">
            <p>{"25 July 2024"}</p>
            <h5 className="text-white">{"An Exploration of the Most Entertaining Cities on Earth."}</h5>
            <ul className="blog-social">
              {BlogBoxShadowList.map((item) => (
                <li key={item.id}>
                  <i className={`icofont icofont-${item.icon}`} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </Col>
  );
};

export default BlogBoxShadow;

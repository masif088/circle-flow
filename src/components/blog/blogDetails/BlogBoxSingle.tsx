import { ImagePath } from "@/constants";
import { BlogBoxShadowList, BlogSingleData, SingleBlogContent } from "@/data/Blog";
import Image from "next/image";
import { Card, CardBody, Col, Label } from "reactstrap";
import CommentSection from "./CommentSection";

const BlogDetails = () => {
  return (
    <Col sm="12">
      <Card>
        <CardBody>
          <div className="blog-single">
            <div className="blog-box blog-details">
              <Image
                className="img-fluid w-100 common-img-size"
                src={`${ImagePath}/blog/blog-single.jpg`}
                alt="blog-main"
                width={100}
                height={100}
                unoptimized
              />
              <div className="blog-details">
                <ul className="blog-social">
                  <li>{"25 July 2025"}</li>
                  {BlogBoxShadowList.map((item) => (
                    <li key={item.id}>
                      <i className={`icofont icofont-${item.icon}`} />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <h5>{"Using a camera's lens to record moments in time is the art form known as photography."}</h5>
                <div className="single-blog-content-top">
                  {SingleBlogContent.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
            <section className="comment-box pb-0">
              <h4>{"Comment"}</h4>
              <hr />
              <ul>
                {BlogSingleData.map((item) => (
                  <li key={item.id}>
                    {item.id !== 2 ? (
                      <CommentSection item={item} md="4" socialComment={true} />
                    ) : (
                      <ul>
                        <li>
                          <CommentSection item={item} xl="12" />
                        </li>
                      </ul>
                    )}
                  </li>
                ))}
                <li className="cmt-box p-0">
                  <Label htmlFor="exampleFormControlTextarea1">Post A Comment</Label>
                  <div className="common-f-start gap-1">
                    <textarea
                      className="form-control"
                      id="exampleFormControlTextarea1"
                      rows={2}
                      placeholder="Comment Here.."
                    ></textarea>
                    <i className="fa fa-paper-plane"></i>
                  </div>
                </li>
              </ul>
            </section>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default BlogDetails;

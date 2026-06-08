import { ImagePath } from "@/constants";
import { BlogBoxShadowList } from "@/data/Blog";
import { CommentSectionProps } from "@/types/commonType";
import Image from "next/image";
import { Col, Row } from "reactstrap";

const CommentSection: React.FC<CommentSectionProps> = ({ socialComment, md, xl, item }) => {
  return (
    <div className="d-flex align-self-center">
      <Image
        className="align-self-center common-img-size"
        src={`${ImagePath}/blog/${item.path}`}
        alt="Generic placeholder image"
        width={100}
        height={100}
        unoptimized
      />
      <div className="flex-grow-1">
        <Row>
          <Col md={md ? md : ""} xl={xl ? xl : ""}>
            <h6 className="mt-0">
              {item.name}
              <span>{" ( Designer )"}</span>
            </h6>
          </Col>
          {socialComment && (
            <Col md={8}>
              <ul className="comment-social float-start float-md-end">
                {BlogBoxShadowList.slice(1, 3).map((list) => (
                  <li key={list.id}>
                    <i className={`icofont icofont-${list.icon}`} />
                    {list.text}
                  </li>
                ))}
              </ul>
            </Col>
          )}
        </Row>
        <p>{item.description}</p>
      </div>
    </div>
  );
};

export default CommentSection;

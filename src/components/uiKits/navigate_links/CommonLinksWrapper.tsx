import { Href } from "@/constants";
import { CommonLinksWrapperProps } from "@/types/uiKits";
import Link from "next/link";
import { Col } from "reactstrap";

const CommonLinksWrapper: React.FC<CommonLinksWrapperProps> = ({ data, className, title }) => {
  return (
    <Col sm="6" xxl="3">
      <div className="card-wrapper border rounded-3 h-100">
        <h6 className="sub-title fw-bold">{title}</h6>
        <div className={`${className}`}>
          {data?.map((item, index) => (
            <p key={index}>
              <Link href={Href} className={item.className}>
                {item.title}
              </Link>
            </p>
          ))}
        </div>
      </div>
    </Col>
  );
};
export default CommonLinksWrapper;

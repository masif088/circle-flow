import { CommonProjectHeaderType } from "@/types/projects";
import Link from "next/link";
import { CardHeader } from "reactstrap";

const CommonProjectHeader: React.FC<CommonProjectHeaderType> = ({ title, subTitle, view }) => {
  return (
    <CardHeader className="card-no-border">
      <div className="common-space">
        <div className="left-header-content">
          <h5>{title}</h5>
          {subTitle && <p className="m-0 c-o-light">{subTitle}</p>}
        </div>
        <div className="card-header-right-btn">
          {view && (
            <Link className="c-o-light" href={view}>
              View All
            </Link>
          )}
        </div>
      </div>
    </CardHeader>
  );
};
export default CommonProjectHeader;

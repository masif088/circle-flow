import { FooterType } from "@/types/projects";
import SvgIcon from "@/utils/SvgIcon";
import { UncontrolledTooltip } from "reactstrap";

const Footer: React.FC<FooterType> = ({ data, index }) => {
  return (
    <div className="project-bottom common-space">
      <div className="common-flex">
        <span id={`attachment-${index}`}>
          <SvgIcon className="me-2" iconId="project-attachment" />
          {data.attachmentNumber}
        </span>
        <UncontrolledTooltip target={`attachment-${index}`}>Attachment</UncontrolledTooltip>
        <span id={`comments-${index}`}>
          <SvgIcon className="me-2" iconId="project-cmt" />
          {data.commentsNumber}
        </span>
        <UncontrolledTooltip target={`comments-${index}`}>Comments</UncontrolledTooltip>
      </div>
      <p className="mb-0 c-o-light">
        <SvgIcon className="me-2" iconId="vector-calendar" />
        {data.date}
      </p>
    </div>
  );
};
export default Footer;

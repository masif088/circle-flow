import { Href } from "@/constants";
import { IconCategory } from "@/types/animations";
import SvgIcon from "@/utils/SvgIcon";
import { Col } from "reactstrap";

const IconWrapper = ({ item }: { item: IconCategory }) => {
  return (
    <Col md="6" xxl="4">
      <div className="card-wrapper border rounded-3">
        <h6 className="sub-title fw-bold">{item.title}</h6>
        <div className="common-flex">
          {item.svgIcon &&
            item.svgIcon.map((icon, index) => (
              <a href={Href} key={index} className={`bg-light-${item?.color}`}>
                <SvgIcon iconId={icon} className={`${item?.key == "stroke" ? `stroke-${item?.color}` : "fill-icon"}`} />
              </a>
            ))}
          {item.featherIcon &&
            item.featherIcon.map((icon, index) => (
              <a href={Href} key={index} className={`bg-light-${item?.color}`}>
                {icon}
              </a>
            ))}
          {item.icofontIcon &&
            item.icofontIcon.map((icon, index) => (
              <a href={Href} key={index} className={`bg-light-${item?.color}`}>
                <i className={`${item.color ? `txt-${item.color}` : ""} icofont icofont-${icon}`} />
              </a>
            ))}
          {item.fontawesomeIcon &&
            item.fontawesomeIcon.map((icon, index) => (
              <a href={Href} key={index} className={`bg-light-${item?.color}`}>
                <i className={`${item.color ? `txt-${item.color}` : ""} fa fa-${icon}`} />
              </a>
            ))}
        </div>
      </div>
    </Col>
  );
};

export default IconWrapper;

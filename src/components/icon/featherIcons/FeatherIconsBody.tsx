import { FeatherIconsData } from "@/data/icons/FeatherIcons";
import { GetIconTagType } from "@/types/icons";
import featherIcons from "feather-icons";
import { Col, Row } from "reactstrap";

const FeatherIconsBody: React.FC<GetIconTagType> = ({ getIconTag }) => {
  return (
    <Row className="icon-lists feather-icons">
      {FeatherIconsData.map((icon, i) => (
        <Col xs="12" sm="6" xl="4" key={i} onClick={() => getIconTag(icon)}>
          <div className="d-flex">
            <div
              dangerouslySetInnerHTML={{
                __html: featherIcons.icons[icon as keyof typeof featherIcons.icons].toSvg({
                  class: "feather-icon",
                  width: 24,
                  height: 24,
                }),
              }}
            />
            <div className="flex-grow-1 align-self-center">
              <h6 className="mt-0">{icon}</h6>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};
export default FeatherIconsBody;

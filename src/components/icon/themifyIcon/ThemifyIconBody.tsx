import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { IconsTitle } from "@/constants";
import { IconsBodyProps } from "@/types/icons";
import { Card, CardBody, Col, Row } from "reactstrap";

const ThemifyIconBody: React.FC<IconsBodyProps> = ({ title, iconType, parentCallback }) => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={`${title} ${IconsTitle}`} />
        <CardBody>
          <Row className="icon-lists">
            {iconType.map((icon, i) => (
              <Col sm="6" md="4" lg="4" key={i} onClick={() => parentCallback(icon)}>
                <i className={icon}></i>
                {icon}
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ThemifyIconBody;

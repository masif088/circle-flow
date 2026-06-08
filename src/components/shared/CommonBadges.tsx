import { BadgesProps } from "@/types/uiKits";
import { Badge, Card, CardBody, CardHeader, Col } from "reactstrap";

const CommonBadges: React.FC<BadgesProps> = ({
  heading,
  headerChildren,
  data,
  roundedPills,
  number,
  className,
  icon,
}) => {
  return (
    <Col sm="12" xl="6">
      <Card>
        <CardHeader className={heading?.class && heading.class}>
          {heading?.title && <h5 className="mb-0">{heading.title}</h5>}
          {heading?.subTitle && <p dangerouslySetInnerHTML={{ __html: heading.subTitle }} className="f-m-light mt-1" />}
          {headerChildren && headerChildren}
        </CardHeader>
        <CardBody>
          <div className="badge-spacing">
            {data.map((item, index) => (
              <Badge
                pill={roundedPills}
                color={`${item.badgeClass ? "transparent" : item.color}`}
                key={item.id || index}
                className={`${item.badgeClass ? item.badgeClass : className}`}
              >
                {number ? item.id : item.text}
                {icon && item.iconName}
              </Badge>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CommonBadges;

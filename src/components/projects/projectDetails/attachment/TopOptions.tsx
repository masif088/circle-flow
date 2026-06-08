import { FileTypesData } from "@/data/Projects";
import SvgIcon from "@/utils/SvgIcon";
import { Card, CardBody, Col } from "reactstrap";

const TopOptions = () => {
  return (
    <Col xs="12">
      <Card>
        <CardBody>
          <div className="common-f-start">
            {FileTypesData.map((fileType, index) => (
              <div key={index} className={fileType.bgClass}>
                <div className={`outer-file-circle ${fileType.shadowClass}`}>
                  <SvgIcon iconId={fileType.icon} />
                </div>
                <p className={`mb-0 ${fileType.textClass}`}>{fileType.label}</p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TopOptions;

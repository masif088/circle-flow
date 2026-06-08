import { FileActionsData, FileItemsData } from "@/data/Projects";
import SvgIcon from "@/utils/SvgIcon";
import Link from "next/link";
import { Card, CardBody, Col, Progress } from "reactstrap";

const BottomOptions = () => {
  return (
    <Col xs="12">
      <Card>
        <CardBody>
          <div className="upload-files-wrapper">
            {FileActionsData.map((action, index) => (
              <div key={index} className={action.containerClass}>
                <div className="d-flex">
                  <SvgIcon iconId={action.icon} />
                  <div>
                    <h6>{action.title}</h6>
                    <p className={`mb-0 ${action.textClass || ""}`}>{action.description}</p>
                  </div>
                </div>
              </div>
            ))}
            {FileItemsData.map((file, index) => (
              <div key={index}>
                <Link href={file.href}>
                  <div className="d-flex">
                    <SvgIcon iconId={file.icon} />
                    <div>
                      <h6>{file.title}</h6>
                      <p className={`mb-0 ${file.textClass}`}>{file.uploadTime}</p>
                    </div>
                  </div>
                </Link>
                <div className="common-space">
                  <p className="mb-0">{file.usedSpace}</p>
                  <span>{file.totalSpace}</span>
                </div>
                <div className="progress">
                  <Progress bar color={file.progressColor} value={file.progressWidth}></Progress>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default BottomOptions;

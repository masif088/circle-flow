import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { FileInputs, LargeFileInputExample, SmallFileInputExample } from "@/constants";
import { FileInputDataList, FileInputSubtitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col } from "reactstrap";
import CommonFileInput from "./common/CommonFileInput";

const FileInput = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={FileInputs} span={FileInputSubtitle} />
        <CardBody>
          {FileInputDataList.map((item, index) => (
            <CommonFileInput label={item.label} multiple={item.multiple} disabled={item.disabled} key={index} />
          ))}
          <CommonFileInput label={SmallFileInputExample} size="sm" />
          <CommonFileInput label={LargeFileInputExample} size="lg" />
        </CardBody>
      </Card>
    </Col>
  );
};

export default FileInput;

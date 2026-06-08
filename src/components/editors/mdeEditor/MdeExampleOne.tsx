import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { MdeEditorExample } from "@/constants";
import { MdeEditorText } from "@/data/Editor";
import SimpleMdeReact from "react-simplemde-editor";
import { Card, CardBody, Col, Row } from "reactstrap";

const MdeExampleOne = () => {
  return (
    <Row>
      <Col sm="12">
        <Card>
          <CommonCardHeader title={MdeEditorExample} />
          <CardBody>
            <SimpleMdeReact
              id="editor_container"
              value={MdeEditorText}
              options={{ autofocus: true, spellChecker: false }}
            />
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default MdeExampleOne;

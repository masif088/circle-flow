import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ReadonlyOptionsTitle } from "@/constants";
import { ReadonlyOptionsSubtitle } from "@/data/forms/FormWidget";
import { Select, Tag } from "antd";
import type { CustomTagProps } from "rc-select/lib/BaseSelect";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const ReadonlyOptions = () => {
  const tagRender = (props: CustomTagProps) => {
    const { label, onClose } = props;

    return (
      <Tag color={"default"} closable={false} onClose={onClose} style={{ marginRight: 3 }}>
        {label}
      </Tag>
    );
  };

  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={ReadonlyOptionsTitle} span={ReadonlyOptionsSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="12" sm="12">
                <Select
                  className="w-100"
                  mode="multiple"
                  value={["tag1", "tag2", "Accent"]}
                  tagRender={tagRender}
                  notFoundContent={null}
                  open={false}
                  showSearch={false}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ReadonlyOptions;

import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ColorsSelectOptionsTitle } from "@/constants";
import { ColorsSelectOptionsSubtitle, TagColors } from "@/data/forms/FormWidget";
import { Select, Tag } from "antd";
import type { CustomTagProps } from "rc-select/lib/BaseSelect";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const getColorForLabel = (label: string) => {
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = label.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % TagColors.length;
  return TagColors[index];
};

const tagRender = (props: CustomTagProps) => {
  const { label, closable, onClose } = props;

  const safeLabel = typeof label === "string" ? label : label?.toString?.() || "default";
  const color = getColorForLabel(safeLabel);

  return (
    <Tag color={color} closable={closable} onClose={onClose} style={{ marginInlineEnd: 4 }}>
      {safeLabel}
    </Tag>
  );
};

const ColorsSelectOptions = () => {
  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={ColorsSelectOptionsTitle} span={ColorsSelectOptionsSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="6" sm="12">
                <Select
                  className="w-100"
                  mode="tags"
                  tagRender={tagRender}
                  defaultValue={[
                    { label: "A+", value: "A+" },
                    { label: "Accent", value: "Accent" },
                  ]}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ColorsSelectOptions;

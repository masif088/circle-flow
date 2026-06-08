import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ReadWriteOptionsTitle } from "@/constants";
import { ReadWriteOptionsData, ReadWriteOptionsSubtitle } from "@/data/forms/FormWidget";
import { Select, Tag } from "antd";
import type { CustomTagProps } from "rc-select/lib/BaseSelect";
import { useState } from "react";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const ReadWriteOptions = () => {
  const [selectedValues, setSelectedValues] = useState(["tag1", "tag2", "Accent"]);

  const tagRender = (props: CustomTagProps) => {
    const { label, value, onClose } = props;
    const isReadOnly = ReadWriteOptionsData.find((opt) => opt.value === value)?.readOnly;

    return (
      <Tag color={isReadOnly ? "default" : "blue"} closable={!isReadOnly} onClose={onClose} style={{ marginRight: 3 }}>
        {label}
      </Tag>
    );
  };

  const handleChange = (newValues: string[]) => {
    const readOnlyValues = ReadWriteOptionsData.filter((opt) => opt.readOnly).map((opt) => opt.value);
    const preservedValues = selectedValues.filter((val) => readOnlyValues.includes(val));
    const mergedValues = Array.from(new Set([...preservedValues, ...newValues]));

    setSelectedValues(mergedValues);
  };

  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={ReadWriteOptionsTitle} span={ReadWriteOptionsSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="12" sm="12">
                <Select
                  className="w-100"
                  mode="tags"
                  options={ReadWriteOptionsData}
                  value={selectedValues}
                  onChange={handleChange}
                  tagRender={tagRender}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ReadWriteOptions;

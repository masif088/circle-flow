import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { FlagsSelectionTitle } from "@/constants";
import { FlagsSelectionData, FlagsSelectionSubtitle } from "@/data/forms/FormWidget";
import { Select, Tag } from "antd";
import Image from "next/image";
import type { CustomTagProps } from "rc-select/lib/BaseSelect";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const tagRender = (props: CustomTagProps) => {
  const { value, closable, onClose } = props;

  const item =
    typeof value === "object" ? value : FlagsSelectionData.find((opt) => opt.value === value) || { value, code: "UN" };

  return (
    <Tag closable={closable} onClose={onClose} style={{ marginInlineEnd: 4 }}>
      <Image
        src={`https://flagicons.lipis.dev/flags/4x3/${item.code.toLowerCase()}.svg`}
        alt={item.value}
        width={20}
        height={15}
        unoptimized
      />
      &nbsp;{item.value}
    </Tag>
  );
};

const FlagsSelection = () => {
  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={FlagsSelectionTitle} span={FlagsSelectionSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="6" sm="12">
                <Select
                  className="w-100"
                  mode="multiple"
                  tagRender={tagRender}
                  defaultValue={[
                    { value: "India", code: "IN" },
                    { value: "United States", code: "US" },
                  ]}
                  options={FlagsSelectionData.map((item) => ({
                    value: item.value,
                    label: item.value,
                    code: item.code,
                  }))}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default FlagsSelection;

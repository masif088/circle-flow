import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { SelectSizings } from "@/constants";
import { SelectSizingData, SelectSizingSubtitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Input } from "reactstrap";

const SelectSizing = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={SelectSizings} span={SelectSizingSubtitle} />
        <CardBody>
          <Input bsSize="sm" type="select" name="select">
            {SelectSizingData.map((item, index) => (
              <option value={item.value} key={index}>
                {item.label}
              </option>
            ))}
          </Input>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SelectSizing;

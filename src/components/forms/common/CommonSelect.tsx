import { SelectProps } from "@/types/forms";
import { Col, Input, Label } from "reactstrap";

const CommonSelect: React.FC<SelectProps> = ({ title, colClass, id, data, labelClass, inputClass }) => {
  return (
    <Col xs="12" className={colClass}>
      <Label htmlFor={id} className={labelClass}>
        {title}
      </Label>
      <Input type="select" id={id} required className={inputClass}>
        {data.map((item, index) => (
          <option value={item.value} key={index}>
            {item.label}
          </option>
        ))}
      </Input>
    </Col>
  );
};

export default CommonSelect;

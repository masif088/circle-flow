import { IconCheckbox } from "@/constants";
import { CustomCheckboxList } from "@/data/forms/FormControls";
import { Col, Input, Label } from "reactstrap";

export const IconCheckboxes = () => {
  return (
    <Col xl="4" sm="12" className="order-xl-0 order-sm-1">
      <div className="card-wrapper border rounded-3 h-100 checkbox-checked">
        <h6 className="sub-title">{IconCheckbox}</h6>
        <div className="form-check checkbox checkbox-primary ps-0 main-icon-checkbox">
          <ul className="checkbox-wrapper">
            <li className="p-1 pt-2 pb-2">
              <Input className="checkbox-shadow" id="checkbox-icon" type="checkbox" />
              <Label check htmlFor="checkbox-icon">
                <i className="fa fa-sliders" />
                <span>Sliders</span>
              </Label>
            </li>
            {CustomCheckboxList.map(({ icon, id, text, defaultChecked }, index) => (
              <li key={index}>
                <Input
                  className="checkbox-shadow"
                  id={`checkbox-icon-${id}`}
                  type="checkbox"
                  defaultChecked={defaultChecked}
                />
                <Label htmlFor={`checkbox-icon-${id}`} check>
                  <i className={`fa fa-${icon}`}></i>
                  <span>{text}</span>
                </Label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Col>
  );
};

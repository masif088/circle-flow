import { Href } from "@/constants";
import { ButtonDropdownList, SimpleButtonData, VerticalRadioList } from "@/data/buttons/Buttons";
import { Fragment, useState } from "react";
import { Button, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Input, Label } from "reactstrap";

const VerticalVariations = () => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);
  const [selectedValue, setSelectedValue] = useState("vbtn-radio1");

  const handleChange = (id: string) => {
    setSelectedValue(id);
  };

  const toggleDropdown = (index: number) => {
    setOpenIndexes((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  };

  return (
    <Col xxl="6">
      <div className="card-wrapper border rounded-3 h-100">
        <h6 className="sub-title fw-bold">Vertical Variations</h6>
        <div className="d-flex gap-3 align-items-end flex-wrap">
          <div className="btn-group-vertical">
            {SimpleButtonData.map((btn, index) => (
              <Button key={index} className={btn.className} color="transparent">
                {btn.label}
              </Button>
            ))}
          </div>
          <div className="btn-group-vertical buttons-box">
            {ButtonDropdownList.map((item, index) =>
              item.hasDropdown ? (
                <Dropdown
                  key={index}
                  isOpen={openIndexes.includes(index)}
                  toggle={() => toggleDropdown(index)}
                  direction={item.direction}
                  className="w-100"
                >
                  <DropdownToggle caret color="transparent" className={`${item.className} text-center w-100`}>
                    {item.label}
                  </DropdownToggle>
                  <DropdownMenu>
                    <DropdownItem href={Href}>Dropdown link 2</DropdownItem>
                    <DropdownItem href={Href}>Dropdown link 1</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              ) : (
                <Button key={index} className={`${item.className} w-100`} color="transparent">
                  {item.label}
                </Button>
              )
            )}
          </div>
          <div className="btn-group-vertical">
            {VerticalRadioList.map((item) => (
              <Fragment key={item.id}>
                <Input
                  type="radio"
                  className="btn-check"
                  name="vbtn-radio"
                  id={item.id}
                  checked={selectedValue === item.id}
                  onChange={() => handleChange(item.id)}
                />
                <Label
                  className={`btn btn-outline-primary ${item.id === "vbtn-radio3" ? "mb-0" : ""}`}
                  htmlFor={item.id}
                >
                  {item.label}
                </Label>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </Col>
  );
};
export default VerticalVariations;

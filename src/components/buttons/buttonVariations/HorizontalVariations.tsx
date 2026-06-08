import { ButtonGroupsToolbarData, CheckboxItems, HorizontalGroupData, OutlineButtonList } from "@/data/buttons/Buttons";
import { Fragment, useState } from "react";
import {
  Button,
  ButtonGroup,
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Input,
  Label,
  Row,
} from "reactstrap";

const HorizontalVariations = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggle = () => setDropdownOpen(!dropdownOpen);

  const handleToggle = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Col xxl="6">
      <Row className="g-3">
        <Col xl="12" sm="6">
          <div className="card-wrapper border rounded-3 h-100">
            <h6 className="sub-title fw-bold">Horizontal Variations</h6>
            <div className="button-wrapper button-box">
              <ButtonGroup>
                {OutlineButtonList.map((label, index) => (
                  <Button key={index} color="outline-primary">
                    {label}
                  </Button>
                ))}
              </ButtonGroup>
              <ButtonGroup>
                {HorizontalGroupData.map((item, index) =>
                  item.isDropdown && item.dropdownItems ? (
                    <Dropdown key={index} isOpen={dropdownOpen} toggle={toggle}>
                      <DropdownToggle caret color={item.color}>
                        {item.label}
                      </DropdownToggle>
                      <DropdownMenu>
                        {item.dropdownItems.map((dropdownItem, i) => (
                          <DropdownItem key={i} href={dropdownItem.href}>
                            {dropdownItem.label}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    </Dropdown>
                  ) : (
                    <Button key={index} color={item.color}>
                      {item.label}
                    </Button>
                  )
                )}
              </ButtonGroup>
              <ButtonGroup className="select-checkbox">
                {CheckboxItems.map((item) => (
                  <Fragment key={item.id}>
                    <Input
                      className="btn-check"
                      type="checkbox"
                      id={item.id}
                      checked={!!checkedItems[item.id]}
                      onChange={() => handleToggle(item.id)}
                    />
                    <Label className={`btn btn-outline-${item.color} mb-0`} htmlFor={item.id}>
                      {item.label}
                    </Label>
                  </Fragment>
                ))}
              </ButtonGroup>
            </div>
          </div>
        </Col>
        <Col xl="12" sm="6">
          <div className="card-wrapper border rounded-3 h-100">
            <h6 className="sub-title fw-bold">Button Toolbar</h6>
            <div className="btn-toolbar">
              {ButtonGroupsToolbarData.map((group, index) => (
                <ButtonGroup key={index} className="me-2 mb-2">
                  {group.buttons.map((btn, idx) => (
                    <Button key={idx} color={btn.color}>
                      {btn.label}
                    </Button>
                  ))}
                </ButtonGroup>
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </Col>
  );
};
export default HorizontalVariations;

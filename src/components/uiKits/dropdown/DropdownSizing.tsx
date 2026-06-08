import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, DropdownButtonData } from "@/data/uiKits/Dropdown";
import { Fragment, useState } from "react";
import {
  Button,
  ButtonGroup,
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";

const DropdownSizing = () => {
  const [openId, setOpenId] = useState(-1);
  const toggleId = (id: number) => {
    setOpenId((pre) => (pre == id ? -1 : id));
  };
  return (
    <Col md="12">
      <CommonCardWrapper heading={CardHeaderData.DropdownSizing} bodyClass="dark-dropdown-box0">
        <div className="common-flex">
          {DropdownButtonData.map((btn, index) => (
            <ButtonGroup key={index}>
              {btn.isSplit ? (
                <Fragment>
                  <Button outline color={btn.buttonClass} size={btn.size}>
                    {btn.buttonText}
                  </Button>
                  <UncontrolledDropdown group>
                    <DropdownToggle className={btn.buttonClass} color={btn.buttonClass} size={btn.size}>
                      <i className="icofont icofont-arrow-down"></i>
                    </DropdownToggle>
                    <DropdownMenu className="dropdown-block">
                      {btn.menuItems &&
                        btn.menuItems.map((item, index) => (
                          <Fragment key={index}>
                            {!item.divider ? (
                              <DropdownItem href={Href}>{item.label}</DropdownItem>
                            ) : (
                              <DropdownItem href={Href} divider></DropdownItem>
                            )}
                          </Fragment>
                        ))}
                    </DropdownMenu>
                  </UncontrolledDropdown>
                </Fragment>
              ) : (
                <Fragment>
                  <Dropdown isOpen={openId === index} toggle={() => toggleId(index)}>
                    <DropdownToggle caret={true} className={btn.buttonClass} color={btn.buttonClass} size={btn.size}>
                      {btn.buttonText}
                    </DropdownToggle>
                    <DropdownMenu className="dropdown-block">
                      {btn.menuItems &&
                        btn.menuItems.map((item, index) => (
                          <Fragment key={index}>
                            {!item.divider ? (
                              <DropdownItem href={Href}>{item.label}</DropdownItem>
                            ) : (
                              <DropdownItem href={Href} divider></DropdownItem>
                            )}
                          </Fragment>
                        ))}
                    </DropdownMenu>
                  </Dropdown>
                </Fragment>
              )}
            </ButtonGroup>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default DropdownSizing;

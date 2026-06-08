import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, SplitDropdownData } from "@/data/uiKits/Dropdown";
import { Button, ButtonGroup, Col, DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

const SplitDropdown = () => {
  return (
    <Col sm="12" xl="12">
      <CommonCardWrapper
        heading={CardHeaderData.SplitDropdown}
        className="split-dropdown"
        bodyClass="dropdown-basic m-0"
      >
        <div className="common-flex">
          {SplitDropdownData &&
            SplitDropdownData.map((data, index) => (
              <ButtonGroup key={index}>
                <Button outline color={data.class}>
                  {data.text}
                </Button>
                <UncontrolledDropdown className="separated-btn" group>
                  <DropdownToggle color={data.class}>
                    <i className="icofont icofont-arrow-down"></i>
                  </DropdownToggle>
                  <DropdownMenu className="dropdown-content">
                    {data.menulist &&
                      data.menulist.map((item, index) => (
                        <DropdownItem href={Href} key={index}>
                          {item.item}
                        </DropdownItem>
                      ))}
                  </DropdownMenu>
                </UncontrolledDropdown>
              </ButtonGroup>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default SplitDropdown;

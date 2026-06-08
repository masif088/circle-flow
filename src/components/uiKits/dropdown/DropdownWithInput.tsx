import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Dropdown";
import { MouseEvent, useState } from "react";
import {
  ButtonGroup,
  Col,
  Dropdown,
  DropdownMenu,
  DropdownToggle,
  Input,
  InputGroup,
  InputGroupText,
} from "reactstrap";

const DropdownWithInput = () => {
  const [open, setOpen] = useState(false);
  const stopPropagation = (e: MouseEvent<HTMLInputElement>) => e.stopPropagation();
  return (
    <Col xl="4" sm="6">
      <CommonCardWrapper heading={CardHeaderData.DropdownWithInput}>
        <div className="common-flex">
          <ButtonGroup>
            <Dropdown isOpen={open} toggle={() => setOpen(!open)}>
              <DropdownToggle color="warning">Inputs</DropdownToggle>
              <DropdownMenu className="dropdown-block dropdown-wrapper dark-input-type">
                <li>
                  <InputGroup className="rounded-0 border-0 shadow-none">
                    <InputGroupText>
                      <Input className="mt-0 me-2 checkbox-primary" type="checkbox" onClick={stopPropagation} />
                      <span className="f-14">{"Default checkbox"}</span>
                    </InputGroupText>
                  </InputGroup>
                  <InputGroup className="rounded-0 border-0 shadow-none">
                    <InputGroupText>
                      <Input className="mt-0 me-2 checkbox-primary" type="radio" onClick={stopPropagation} />
                      <span className="f-14">{"Default radio"}</span>
                    </InputGroupText>
                  </InputGroup>
                </li>
              </DropdownMenu>
            </Dropdown>
          </ButtonGroup>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default DropdownWithInput;

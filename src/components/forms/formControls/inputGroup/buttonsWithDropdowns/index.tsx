import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ButtonsWithDropdown, ButtonsWithDropdownTitle } from "@/constants";
import {
  ButtonWithDropdownData,
  ButtonWithDropForth,
  ButtonWithDropOne,
  ButtonWithDropThird,
  ButtonWithDropTwo,
} from "@/data/forms/FormControls";
import { Card, CardBody, Col, Input, InputGroup } from "reactstrap";
import ButtonDropdownList from "./common/ButtonDropdownList";

const ButtonsWithDropdowns = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={ButtonsWithDropdown} span={ButtonWithDropdownData} />
        <CardBody className="main-custom-form card-wrapper input-group-wrapper">
          <InputGroup>
            <ButtonDropdownList
              color="primary"
              outline={true}
              title={ButtonsWithDropdownTitle}
              divider={true}
              options={ButtonWithDropOne}
            />
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <Input type="text" />
            <ButtonDropdownList
              color="secondary"
              outline={true}
              title={ButtonsWithDropdownTitle}
              divider={true}
              options={ButtonWithDropTwo}
            />
          </InputGroup>
          <InputGroup>
            <ButtonDropdownList
              color="primary"
              title={ButtonsWithDropdownTitle}
              divider={true}
              options={ButtonWithDropThird}
            />
            <Input type="text" />
            <ButtonDropdownList
              color="primary"
              title={ButtonsWithDropdownTitle}
              divider={true}
              options={ButtonWithDropForth}
            />
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ButtonsWithDropdowns;

import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AddonPlaceHolder, ButtonAddon, SubmitButtonAddon, SubmitButtonAddonPlaceHolder } from "@/constants";
import { ButtonAddonData } from "@/data/forms/FormControls";
import { Button, Card, CardBody, Col, Input, InputGroup } from "reactstrap";

const ButtonAddons = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={ButtonAddon} span={ButtonAddonData} />
        <CardBody className="card-wrapper input-group-wrapper">
          <InputGroup>
            <Button color="secondary" outline id="button-addon1">
              {"$ 25"}
            </Button>
            <Input type="text" id="button-addon1" />
          </InputGroup>
          <InputGroup>
            <Input type="text" placeholder={SubmitButtonAddonPlaceHolder} id="button-addon2" />
            <Button color="primary" outline id="button-addon2">
              {SubmitButtonAddon}
            </Button>
          </InputGroup>
          <InputGroup>
            <Button color="secondary">
              <span>&#8364; </span>
            </Button>
            <Button color="primary">{"0.0114419"}</Button>
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <Input type="text" placeholder={AddonPlaceHolder} />
            <Button color="secondary">
              <span>&#8377;</span>
            </Button>
            <Button color="primary">{"500"}</Button>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ButtonAddons;

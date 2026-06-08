import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CustomFileInputs, CustomFileInputsSubmit, CustomFileInputsUpload, CustomFileInputsVerify } from "@/constants";
import { CustomeFileInputData } from "@/data/forms/FormControls";
import { Button, Card, CardBody, Col, Input, InputGroup, InputGroupText } from "reactstrap";

const CustomFileInput = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={CustomFileInputs} span={CustomeFileInputData} />
        <CardBody className="main-custom-form input-group-wrapper">
          <InputGroup>
            <InputGroupText htmlFor="inputGroupFile01">{CustomFileInputsUpload}</InputGroupText>
            <Input id="inputGroupFile01" type="file" />
          </InputGroup>
          <InputGroup>
            <Input id="inputGroupFile02" type="file" />
            <InputGroupText htmlFor="inputGroupFile02">{CustomFileInputsVerify}</InputGroupText>
          </InputGroup>
          <InputGroup>
            <Button color="secondary" id="inputGroupFileAddon03" outline>
              <i className="icofont icofont-ui-copy"></i>
            </Button>
            <Input id="inputGroupFile03" type="file" />
          </InputGroup>
          <InputGroup>
            <Input id="inputGroupFile04" type="file" />
            <Button color="secondary" id="inputGroupFileAddon04" outline>
              {CustomFileInputsSubmit}
            </Button>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomFileInput;

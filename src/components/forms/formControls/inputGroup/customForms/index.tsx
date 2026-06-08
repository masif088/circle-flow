import CommonCardHeader from "@/components/shared/CommonCardHeader";
import {
  CustomForm,
  CustomFormSubmit,
  FavoriteChocolatesTitle,
  FavoriteColorsTitle,
  FavoriteThemeTitle,
  OptionsFormGroup,
  PixelstrapThemeTitle,
} from "@/constants";
import { ChocolateData, ColorData, CustomFormData, FavoriteThemeData, PixelData } from "@/data/forms/FormControls";
import { Button, Card, CardBody, Col, InputGroup, InputGroupText } from "reactstrap";
import CustomFormSelect from "./common/CustomFormSelect";

const CustomForms = () => {
  return (
    <Col md="6">
      <Card>
        <CommonCardHeader title={CustomForm} span={CustomFormData} />
        <CardBody className="common-flex main-custom-form">
          <InputGroup>
            <InputGroupText htmlFor="inputGroupSelect01">{OptionsFormGroup}</InputGroupText>
            <CustomFormSelect inputId="inputGroupSelect01" title={PixelstrapThemeTitle} options={PixelData} />
          </InputGroup>
          <InputGroup>
            <CustomFormSelect inputId="inputGroupSelect02" title={FavoriteColorsTitle} options={ColorData} />
            <InputGroupText htmlFor="inputGroupSelect02">{OptionsFormGroup}</InputGroupText>
          </InputGroup>
          <InputGroup>
            <Button color="secondary" outline>
              <i className="icofont icofont-credit-card"></i>
            </Button>
            <CustomFormSelect inputId="inputGroupSelect03" title={FavoriteChocolatesTitle} options={ChocolateData} />
          </InputGroup>
          <InputGroup>
            <CustomFormSelect inputId="inputGroupSelect04" title={FavoriteThemeTitle} options={FavoriteThemeData} />
            <Button color="secondary" outline>
              {CustomFormSubmit}
            </Button>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomForms;

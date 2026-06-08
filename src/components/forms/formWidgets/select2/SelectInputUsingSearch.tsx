import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { SelectInputUsingSearchTitle } from "@/constants";
import { SelectInputSearchOption, SelectInputUsingSearchSubtitle } from "@/data/forms/FormWidget";
import { OptionType } from "@/types/forms";
import Select, { SingleValue } from "react-select";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const SelectInputUsingSearch = () => {
  const handleChange = (selectedOption: SingleValue<OptionType>) => {
    console.log(selectedOption);
  };
  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={SelectInputUsingSearchTitle} span={SelectInputUsingSearchSubtitle} />
        <CardBody>
          <Form className="international-num">
            <Row>
              <Col xs="12">
                <Select
                  options={SelectInputSearchOption}
                  onChange={handleChange}
                  placeholder="Select Your Profession"
                  isClearable
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SelectInputUsingSearch;

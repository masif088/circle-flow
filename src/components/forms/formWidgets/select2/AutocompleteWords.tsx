import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AutocompleteWordsTitle } from "@/constants";
import { AllMovieOptions, AutocompleteWordsSubtitle } from "@/data/forms/FormWidget";
import { Select } from "antd";
import { useState } from "react";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const AutocompleteWords = () => {
  const [filteredOptions, setFilteredOptions] = useState(AllMovieOptions);
  const [value, setValue] = useState<string | undefined>(undefined);

  const handleSearch = (input: string) => {
    const filtered = AllMovieOptions.filter((item) => item.label?.toLowerCase().includes(input.toLowerCase()));
    setFilteredOptions(filtered);
  };

  const handleChange = (newValue: string) => {
    setValue(newValue);
  };

  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={AutocompleteWordsTitle} span={AutocompleteWordsSubtitle} />
        <CardBody>
          <Form className="international-num">
            <Row>
              <Col xs="12">
                <Select
                  className="w-100"
                  showSearch
                  value={value}
                  placeholder="Search..."
                  filterOption={false}
                  onSearch={handleSearch}
                  onChange={handleChange}
                  notFoundContent={"No Data"}
                  options={filteredOptions}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AutocompleteWords;

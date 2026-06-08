import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { MovieSuggestionsTitle } from "@/constants";
import { AllMovieOptions, MovieSuggestionsSubtitle } from "@/data/forms/FormWidget";
import { OptionType } from "@/types/forms";
import React, { useState } from "react";
import { components, MultiValueGenericProps, StylesConfig } from "react-select";
import CreatableSelect from "react-select/creatable";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const customStyles: StylesConfig<OptionType, true> = {
  multiValue: (styles, { data }) => ({
    ...styles,
    backgroundColor: data.isValid === false ? "#f8d7da" : styles.backgroundColor,
    color: data.isValid === false ? "#721c24" : styles.color,
  }),
};

const MultiValueLabel = (props: MultiValueGenericProps<OptionType>) => {
  return <components.MultiValueLabel {...props}>{props.data.label}</components.MultiValueLabel>;
};

const MovieSuggestions: React.FC = () => {
  const [selectedOptions, setSelectedOptions] = useState<OptionType[]>([]);

  const handleChange = (newValue: readonly OptionType[]) => {
    setSelectedOptions([...newValue]);
  };

  const handleCreate = (inputValue: string) => {
    const newOption: OptionType = {
      label: inputValue,
      value: inputValue.toLowerCase().replace(/\s+/g, "-"),
      isValid: false,
    };

    setSelectedOptions((prev) => [...prev, newOption]);
    setTimeout(() => {
      setSelectedOptions((prev) => prev.filter((opt) => opt.value !== newOption.value));
    }, 1000);
  };

  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={MovieSuggestionsTitle} span={MovieSuggestionsSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="12" sm="12">
                <CreatableSelect<OptionType, true>
                  isMulti
                  placeholder="Enter movie names"
                  options={AllMovieOptions}
                  value={selectedOptions}
                  onChange={handleChange}
                  onCreateOption={handleCreate}
                  styles={customStyles}
                  components={{ MultiValueLabel }}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MovieSuggestions;

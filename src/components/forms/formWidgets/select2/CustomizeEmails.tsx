import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CustomizeEmailsTitle } from "@/constants";
import { CustomizeEmailsSubtitle, EmailOptions } from "@/data/forms/FormWidget";
import { EmailOption } from "@/types/forms";
import { useState } from "react";
import type { MultiValue, OptionProps, StylesConfig } from "react-select";
import CreatableSelect from "react-select/creatable";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const CustomOption = (props: OptionProps<EmailOption, true>) => {
  const { data, innerRef, innerProps } = props;
  return (
    <div ref={innerRef} {...innerProps} className="custom-option">
      <span className="flag" style={{ marginRight: 8 }}>
        {data.flag}
      </span>
      <span className="email">{data.label}</span>
    </div>
  );
};

const CustomizeEmails = () => {
  const [selectedEmails, setSelectedEmails] = useState<EmailOption[]>([]);

  const handleChange = (newValue: MultiValue<EmailOption>) => {
    setSelectedEmails(newValue as EmailOption[]);
  };

  const customStyles: StylesConfig<EmailOption, true> = {
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#7B61FF",
      color: "white",
      borderRadius: "999px",
      paddingLeft: "10px",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "white",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "white",
      ":hover": {
        backgroundColor: "#6a4bcc",
        color: "white",
      },
    }),
  };

  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={CustomizeEmailsTitle} span={CustomizeEmailsSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="12" sm="12">
                <CreatableSelect
                  isMulti
                  options={EmailOptions}
                  value={selectedEmails}
                  onChange={handleChange}
                  components={{ Option: CustomOption }}
                  placeholder="Enter emails..."
                  styles={customStyles}
                  classNamePrefix="email-select"
                  formatCreateLabel={(inputValue) => `Add "${inputValue}"`}
                  isValidNewOption={(inputValue) => /\S+@\S+\.\S+/.test(inputValue)}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomizeEmails;

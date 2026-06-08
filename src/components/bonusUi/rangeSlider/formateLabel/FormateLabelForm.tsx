import { useState } from "react";
import { Range, getTrackBackground } from "react-range";
import { Col, Form, FormGroup, Row } from "reactstrap";

const FormateLabelForm = () => {
  const [values, setValues] = useState([10.0]);

  return (
    <Form className="theme-form form-label-align-right">
      <FormGroup>
        <Row className="py-1">
          <Col md="10">
            <div className="format-range__container">
              <Range
                values={values}
                step={1.0}
                min={0.0}
                max={20.0}
                onChange={(values) => setValues(values)}
                renderTrack={({ props, children }) => (
                  <div
                    onMouseDown={props.onMouseDown}
                    onTouchStart={props.onTouchStart}
                    className="format-range__track-wrapper"
                  >
                    <output className="format-range__min-label">0.00</output>
                    <div
                      ref={props.ref}
                      className="format-range__track"
                      style={{
                        background: getTrackBackground({
                          values: values,
                          colors: ["#4AAD8A", "#ccc"],
                          min: 0,
                          max: 20,
                        }),
                      }}
                    >
                      {children}
                    </div>
                    <output className="format-range__max-label">20.00</output>
                  </div>
                )}
                renderThumb={({ props, index }) => (
                  <div {...props} key={index} className="format-range__thumb">
                    <div className="format-range__thumb-inner" />
                  </div>
                )}
              />
              <output className="format-range__output">{values[0]}.00</output>
            </div>
          </Col>
        </Row>
      </FormGroup>
    </Form>
  );
};

export default FormateLabelForm;

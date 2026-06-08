import { useState } from "react";
import { Range, getTrackBackground } from "react-range";
import { Col, Form, FormGroup, Row } from "reactstrap";

const MinMaxValueForm = () => {
  const [values, setValues] = useState([550]);

  return (
    <Form className="theme-form form-label-align-right">
      <FormGroup>
        <Row className="py-1">
          <Col md="10">
            <div className="range-slider-wrapper-secondary">
              <Range
                values={values}
                step={1}
                min={100}
                max={1000}
                onChange={(values) => setValues(values)}
                renderTrack={({ props, children }) => (
                  <div
                    onMouseDown={props.onMouseDown}
                    onTouchStart={props.onTouchStart}
                    className="range-track-container-secondary"
                  >
                    <output className="range-output">100</output>
                    <div
                      ref={props.ref}
                      className="range-track-secondary"
                      style={{
                        background: getTrackBackground({
                          values: values,
                          colors: ["var(--theme-secondary)", "#ccc"],
                          min: 100,
                          max: 1000,
                        }),
                      }}
                    >
                      {children}
                    </div>
                    <output className="range-output">1000</output>
                  </div>
                )}
                renderThumb={({ props, index }) => (
                  <div {...props} key={index} className="range-thumb-secondary">
                    <div className="range-thumb-inner-secondary" />
                  </div>
                )}
              />
              <output className="mt-3" id="output">
                {values[0]}
              </output>
            </div>
          </Col>
        </Row>
      </FormGroup>
    </Form>
  );
};

export default MinMaxValueForm;

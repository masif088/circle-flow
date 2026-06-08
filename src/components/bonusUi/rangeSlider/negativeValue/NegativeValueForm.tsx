import { useState } from "react";
import { Range, getTrackBackground } from "react-range";
import { Col, Form, FormGroup, Row } from "reactstrap";

const NegativeValueForm = () => {
  const [values, setValues] = useState([-10]);

  return (
    <Form className="theme-form form-label-align-right">
      <FormGroup>
        <Row className="py-1">
          <Col md="10">
            <div className="range-slider-wrapper-negative">
              <Range
                values={values}
                step={-1}
                min={-20}
                max={0}
                onChange={(values) => setValues(values)}
                renderTrack={({ props, children }) => (
                  <div
                    onMouseDown={props.onMouseDown}
                    onTouchStart={props.onTouchStart}
                    className="range-track-container-negative"
                  >
                    <output className="range-output">-20</output>
                    <div
                      ref={props.ref}
                      className="range-track-negative"
                      style={{
                        background: getTrackBackground({
                          values: values,
                          colors: ["#9560DD", "#ccc"],
                          min: -20,
                          max: 0,
                        }),
                      }}
                    >
                      {children}
                    </div>
                    <output className="range-output">0</output>
                  </div>
                )}
                renderThumb={({ props, index }) => (
                  <div {...props} key={index} className="range-thumb-negative">
                    <div className="range-thumb-inner-negative" />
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

export default NegativeValueForm;

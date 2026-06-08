import { useState } from "react";
import { Range, getTrackBackground } from "react-range";
import { Col, Form, FormGroup, Row } from "reactstrap";

const PrefixForm = () => {
  const STEP = 1;
  const MIN = 0;
  const MAX = 1000;
  const [values, setValues] = useState([200, 800]);

  return (
    <Form className="theme-form form-label-align-right">
      <FormGroup>
        <Row className="py-1">
          <Col md="10">
            <Range
              values={values}
              step={STEP}
              min={MIN}
              max={MAX}
              onChange={(values) => {
                setValues(values);
              }}
              renderTrack={({ props, children }) => (
                <div
                  onMouseDown={props.onMouseDown}
                  onTouchStart={props.onTouchStart}
                  className="prefix-range__track-container"
                >
                  <output className="prefix-range__output">{values[0]}</output>
                  <div
                    ref={props.ref}
                    className="prefix-range__track"
                    style={{
                      background: getTrackBackground({
                        values,
                        colors: ["#ccc", "#feb858", "#ccc"],
                        min: MIN,
                        max: MAX,
                      }),
                    }}
                  >
                    {children}
                  </div>
                  <output className="prefix-range__output">{values[1]}</output>
                </div>
              )}
              renderThumb={({ props, index }) => (
                <div {...props} key={`thumb-${index}`} className="prefix-range__thumb">
                  <div className="prefix-range__thumb-inner" />
                </div>
              )}
            />
          </Col>
        </Row>
      </FormGroup>
    </Form>
  );
};

export default PrefixForm;

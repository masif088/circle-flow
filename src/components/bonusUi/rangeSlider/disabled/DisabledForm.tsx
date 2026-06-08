import { useState } from "react";
import { Range, getTrackBackground } from "react-range";
import { Col, Form, FormGroup, Row } from "reactstrap";

const DisabledForm = () => {
  const [values, setValues] = useState([10]);

  return (
    <Form className="theme-form form-label-align-right">
      <FormGroup>
        <Row className="py-1">
          <Col md="10">
            <div className="d-flex justify-content-center flex-wrap m-3">
              <Range
                values={values}
                step={1}
                min={0}
                max={20}
                onChange={(values) => setValues(values)}
                disabled={true}
                renderTrack={({ props, children }) => (
                  <div
                    onMouseDown={props.onMouseDown}
                    onTouchStart={props.onTouchStart}
                    className="range-track-wrapper d-flex w-100"
                  >
                    <output className="range-min-label">0</output>
                    <div
                      ref={props.ref}
                      className="range-track w-100"
                      style={{
                        background: getTrackBackground({
                          values: values,
                          colors: ["#ccc", "#ccc"],
                          min: 0,
                          max: 20,
                        }),
                      }}
                    >
                      {children}
                    </div>
                    <output className="range-max-label">20</output>
                  </div>
                )}
                renderThumb={({ props, isDragged, index }) => (
                  <div {...props} key={index} className="range-thumb-disable">
                    <div className={`range-thumb-indicator ${isDragged ? "dragged" : ""}`} />
                  </div>
                )}
              />
              <output className="range-output mt-3" id="output">
                {values[0]}
              </output>
            </div>
          </Col>
        </Row>
      </FormGroup>
    </Form>
  );
};

export default DisabledForm;

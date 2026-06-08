import { ImagePath } from "@/constants";
import "animate.css";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { Button, Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import { AnimationOptions } from "../../data/animations/Animate";

const Animate: React.FC = () => {
  const [animation, setAnimation] = useState("bounce");
  const widgetRef = useRef<HTMLDivElement>(null);

  const allAnimations = AnimationOptions.flatMap((group) => group.options);

  const handleAnimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!widgetRef.current || !animation) return;

    const element = widgetRef.current;
    const animClass = `animate__${animation}`;

    element.classList.remove("animate__animated", animClass);
    void element.offsetWidth;

    element.classList.add("animate__animated", animClass);

    element.addEventListener(
      "animationend",
      () => {
        element.classList.remove("animate__animated", animClass);
      },
      { once: true }
    );
  };

  return (
    <Row>
      <Col sm="12">
        <Card className="animate-wrapper">
          <CardBody>
            <Row>
              <Col xl="6" md="8" className="offset-xl-3 offset-md-2">
                <div id="animation-box">
                  <Card innerRef={widgetRef}>
                    <div className="animate-widget">
                      <div>
                        <Image
                          className="img-fluid common-img-size"
                          src={`${ImagePath}/banner/3.jpg`}
                          alt="banner"
                          width={100}
                          height={100}
                          unoptimized
                        />
                      </div>
                      <div className="text-center p-25">
                        <p className="text-muted mb-0">
                          Denouncing pleasure and praising pain was born and I will give you a complete account of the
                          system, and expound the actual teachings
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
                <form className="theme-form text-center" onSubmit={handleAnimate}>
                  <div className="mb-3">
                    <select
                      className="form-select input"
                      value={animation}
                      onChange={(e) => setAnimation(e.target.value)}
                    >
                      {AnimationOptions.map((group) => (
                        <optgroup key={group.label} label={group.label}>
                          {group.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <Button color="primary" type="submit">
                    Animate it
                  </Button>
                </form>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Col>
      <Col sm="12">
        <Card>
          <CardHeader>
            <h5>How to use it?</h5>
            <p className="f-m-light mt-1">
              All you have to do is to add animation name className attribute to html element, like :<code>Fade</code>
            </p>
          </CardHeader>
          <CardBody className="options">
            {allAnimations.map((animationName) => (
              <div key={animationName}>{animationName}</div>
            ))}
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default Animate;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AnimatedModal } from "@/data/bonusUi/AnimatedModal";
import "animate.css";
import Image from "next/image";
import React, { useState } from "react";
import { Button, Card, Col, Form, Row } from "reactstrap";
import AnimatedModalBody from "./AnimatedModal";
import AnimationSelect from "./AnimationSelect";

const AnimatedModalContainer: React.FC = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal((pre) => !pre);
  const [entrance, setEntrance] = useState("fadeIn");
  const [exit, setExit] = useState("fadeOut");

  return (
    <Col sm="12">
      <CommonCardWrapper heading={AnimatedModal.AnimatedTitle} bodyClass="animated-modal-wrapper">
        <Row className="common-align">
          <Col xl="6" md="8">
            <div className="animate-img">
              <Card className="mb-0">
                <div className="animate-widget">
                  <div>
                    <Image
                      className="img-fluid common-img-size"
                      src={`${ImagePath}/slider/6.jpg`}
                      alt="Drawing-room"
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </div>
                  <div className="text-center p-25">
                    <h5>It&apos;s Magic!!</h5>
                    <span className="f-light">
                      Select the animation options given below and then click on the launch button.
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </Col>

          <Col xl="6">
            <Form className="form-inline theme-form animated-modal">
              <AnimationSelect label="IN" value={entrance} type="entrance" onChange={setEntrance} />
              <AnimationSelect label="OUT" value={exit} type="exit" onChange={setExit} />
              <div className="mt-2 text-center w-100">
                <Button color="primary" onClick={toggle}>
                  Launch Modal
                </Button>
              </div>
            </Form>
          </Col>
        </Row>

        <AnimatedModalBody show={modal} entrance={entrance} exit={exit} toggle={toggle} />
      </CommonCardWrapper>
    </Col>
  );
};

export default AnimatedModalContainer;

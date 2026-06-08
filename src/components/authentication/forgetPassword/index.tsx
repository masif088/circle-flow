import {
  CreateYourPassword,
  Done,
  EnterOtp,
  EnterYourMobileNumber,
  Href,
  NewPassword,
  RememberPassword,
  Resend,
  ResetYourPassword,
  RetypePassword,
  Send,
  SignIn,
} from "@/constants";
import Link from "next/link";
import React, { useState } from "react";
import { Button, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap";
import CommonLogo from "../common/CommonLogo";

const ForgetPassword = () => {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const toggle = () => setPasswordVisible(!isPasswordVisible);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <div className="page-wrapper">
      <Container fluid className="p-0">
        <Row>
          <Col xs="12">
            <div className="login-card login-dark">
              <div>
                <div>
                  <CommonLogo />
                </div>
                <div className="login-main">
                  <Form className="theme-form" onSubmit={handleSubmit}>
                    <h4>{ResetYourPassword}</h4>
                    <FormGroup>
                      <Col>
                        <Label>{EnterYourMobileNumber}</Label>
                      </Col>
                      <Row>
                        <Col xs="4" sm="3">
                          <Input className="mb-1" type="text" defaultValue="+ 91" readOnly />
                        </Col>
                        <Col xs="8" sm="9">
                          <Input className="mb-1" type="tel" placeholder="000-000-0000" />
                        </Col>
                        <Col xs="12">
                          <div className="text-end">
                            <Button color="primary" className="m-t-10">
                              {Send}
                            </Button>
                          </div>
                        </Col>
                      </Row>
                    </FormGroup>
                    <div className="mt-4 mb-4">
                      <span className="reset-password-link">
                        {"If don't receive OTP?"}
                        <Link className="btn-link text-danger" href={Href}>
                          {Resend}
                        </Link>
                      </span>
                    </div>
                    <FormGroup>
                      <Col>
                        <Label className="pt-0">{EnterOtp}</Label>
                      </Col>
                      <Row>
                        <Col>
                          <Input className="text-center opt-text" type="text" placeholder="00" maxLength={2} />
                        </Col>
                        <Col>
                          <Input className="text-center opt-text" type="text" placeholder="00" maxLength={2} />
                        </Col>
                        <Col>
                          <Input className="text-center opt-text" type="text" placeholder="00" maxLength={2} />
                        </Col>
                      </Row>
                    </FormGroup>
                    <h6 className="mt-4">{CreateYourPassword}</h6>
                    <FormGroup>
                      <Col>
                        <Label>{NewPassword}</Label>
                      </Col>
                      <div className="form-input position-relative">
                        <Input
                          type={isPasswordVisible ? "text" : "password"}
                          id="password"
                          name="login[password]"
                          required
                          placeholder="*********"
                        />
                        <div className="show-hide" onClick={toggle}>
                          <span className={!isPasswordVisible ? "show" : ""}></span>
                        </div>
                      </div>
                    </FormGroup>
                    <FormGroup>
                      <Col>
                        <Label>{RetypePassword}</Label>
                      </Col>
                      <Input
                        type={isPasswordVisible ? "text" : "password"}
                        id="password"
                        name="login[password]"
                        required
                        placeholder="*********"
                      />
                      <div className="show-hide" onClick={toggle}></div>
                    </FormGroup>
                    <FormGroup className="mb-0">
                      <div className="form-check">
                        <Input id="checkbox1" className="checkbox-primary" type="checkbox" />
                        <Label className="text-muted" htmlFor="checkbox1">
                          {RememberPassword}
                        </Label>
                      </div>
                      <Button color="primary" className="w-100 mt-3" block>
                        {Done}
                      </Button>
                    </FormGroup>
                    <p className="mt-4 mb-0 text-center">
                      {"Already have an account?"}
                      <Link href={`login`} className="ms-2">
                        {SignIn}
                      </Link>
                    </p>
                  </Form>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
export default ForgetPassword;

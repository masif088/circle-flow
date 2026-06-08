import { CreateAccount, CreateYourPassword, Done, NewPassword, RememberPassword, RetypePassword } from "@/constants";
import Link from "next/link";
import React, { useState } from "react";
import { Button, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap";
import CommonLogo from "../common/CommonLogo";

const ResetPassword = () => {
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
                    <h4>{CreateYourPassword}</h4>
                    <FormGroup>
                      <Col>
                        <Label className="col-form-label">{NewPassword}</Label>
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
                        <Label className="col-form-label">{RetypePassword}</Label>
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
                    <p className="mt-4 mb-0">
                      {"Don't have account?"}
                      <Link className="ms-2" href={`register_simple`}>
                        {CreateAccount}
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
export default ResetPassword;

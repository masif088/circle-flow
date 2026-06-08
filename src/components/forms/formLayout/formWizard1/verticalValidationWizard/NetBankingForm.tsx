import { AgreeTerms, NetBanking, SelectYourBank } from "@/constants";
import { NetBankingFormBankList } from "@/data/forms/FormLayout";
import { WizardFormProps } from "@/types/forms";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "react-feather";
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  Col,
  Form,
  FormGroup,
  Input,
  Label,
  Row,
} from "reactstrap";

const NetBankingForm: React.FC<WizardFormProps> = ({ formData, updateFormData, register, errors }) => {
  const [open, setOpen] = useState("");
  const toggle = (id: string) => (open === id ? setOpen("") : setOpen(id));

  return (
    <Form onSubmit={(event) => event.preventDefault()} className="mb-3 needs-validation" noValidate>
      <Row className="g-3">
        <Col md="12">
          <Accordion open={open} toggle={toggle} className="dark-accordion">
            <AccordionItem>
              <AccordionHeader className="bg-light-primary txt-primary" targetId="1">
                {NetBanking}
                {open === "1" ? <ChevronDown className="svg-color" /> : <ChevronUp className="svg-color" />}
              </AccordionHeader>
              <AccordionBody accordionId="1" className="card-wrapper">
                <h6 className="sub-title f-14">{SelectYourBank}</h6>
                <Row className="choose-bank">
                  {NetBankingFormBankList.map((data) => (
                    <Col sm="6" key={data.id}>
                      {data.bankList.map((bankNames, number) => (
                        <FormGroup check key={number} className="radio radio-primary">
                          <Input
                            {...register("bankName", { required: "Bank name is required" })}
                            id={bankNames}
                            type="radio"
                            name="bankName"
                            onChange={updateFormData}
                            defaultChecked={bankNames === formData.bankName}
                            value={bankNames}
                          />
                          <Label htmlFor={bankNames} check>
                            {bankNames} {number}
                          </Label>
                        </FormGroup>
                      ))}
                    </Col>
                  ))}
                  {errors.bankName && <span className="text-danger">{errors.bankName.message}</span>}
                </Row>
              </AccordionBody>
            </AccordionItem>
          </Accordion>
        </Col>
        <Col xs="12">
          <Input
            {...register("feedBack", { required: "Feedback is required" })}
            type="textarea"
            name="feedBack"
            value={formData.feedBack}
            onChange={updateFormData}
            placeholder="Your Feedback"
          />
          {errors.feedBack && <span className="text-danger">{errors.feedBack.message}</span>}
        </Col>
        <Col xs="12">
          <FormGroup className="mb-0" check>
            <Input id="invalidCheck67" type="checkbox" required />
            <Label htmlFor="invalidCheck67" check>
              {AgreeTerms}
            </Label>
          </FormGroup>
        </Col>
      </Row>
    </Form>
  );
};

export default NetBankingForm;

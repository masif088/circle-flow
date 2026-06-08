import { AdditionalOptionsProps } from "@/types/products";
import React from "react";
import SimpleMdeReact from "react-simplemde-editor";
import { Col, Form, Input, Label, Row } from "reactstrap";
import Footer from "./Footer";

const SEOTags: React.FC<AdditionalOptionsProps> = ({ additionalActiveCallBack }) => {
  return (
    <div className="meta-body">
      <Form className="common-form">
        <Row className="g-3">
          <Col xxl="6">
            <Label htmlFor="validationTitle">Meta Title</Label>
            <Input id="validationTitle" type="text" placeholder="Enter meta title" />
          </Col>
          <Col xxl="6">
            <Label htmlFor="validationCustom-9">
              Meta Keywords<span className="c-o-light">&nbsp;(In comma separated)</span>
            </Label>
            <Input id="validationCustom-9" type="text" placeholder="Enter meta keywords" />
          </Col>
          <Col md="12">
            <Label>Meta Description</Label>
            <div className="toolbar-box">
              <SimpleMdeReact options={{ autofocus: true, spellChecker: false }} />
            </div>
            <p className="mb-0 mt-1 f-light">
              Enhance your SEO ranking with an added tag description htmlFor the product.
            </p>
          </Col>
          <Footer previousId={1} nextId={3} activeCallBack={additionalActiveCallBack} />
        </Row>
      </Form>
    </div>
  );
};

export default SEOTags;

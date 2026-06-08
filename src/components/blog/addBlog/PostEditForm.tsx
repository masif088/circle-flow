import { Category, Content, Title, Type, YourContent } from "@/constants";
import { DataTypeahead, PostEditRadios } from "@/data/Blog";
import dynamic from "next/dynamic";
import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
const Typeahead = dynamic(() => import("react-bootstrap-typeahead").then((mod) => mod.Typeahead), {
  ssr: false,
  loading: () => <p>Loading Typeahead...</p>,
});
const SimpleMdeReact = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
  loading: () => <p>Loading Editor...</p>,
});

const PostEditForm = () => {
  return (
    <Form noValidate>
      <Row className="g-3">
        <Col sm="12">
          <FormGroup className="mb-3">
            <Label>{Title}:</Label>
            <Input type="text" placeholder="Post Title" />
          </FormGroup>
          <FormGroup className="mb-3">
            <Label>{Type}:</Label>
            <div className="m-checkbox-inline">
              {PostEditRadios.map((item, index) => (
                <Label htmlFor={`edo-ani${item.id}`} key={index}>
                  <Input
                    className="radio_animated"
                    id={`edo-ani${item.id}`}
                    type="radio"
                    name="rdo-ani"
                    defaultChecked={item.check ? true : false}
                  />
                  {item.text}
                </Label>
              ))}
            </div>
          </FormGroup>
          <FormGroup className="mb-2">
            <Label>
              {Category}:
              <Col sm="12">
                <Typeahead
                  className="mt-2"
                  labelKey="name"
                  multiple
                  options={DataTypeahead}
                  placeholder="Select Your Name"
                />
              </Col>
            </Label>
          </FormGroup>
          <div className="email-wrapper">
            <div className="theme-form">
              <FormGroup className="mb-3">
                <Label className="w-100">{Content}:</Label>
                <SimpleMdeReact
                  id="editor_container"
                  placeholder={YourContent}
                  options={{ autofocus: true, spellChecker: false }}
                />
              </FormGroup>
            </div>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default PostEditForm;

import { YourContent } from "@/constants";
import dynamic from "next/dynamic";
import { Col, Input, Label } from "reactstrap";
const SimpleMdeReact = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
  loading: () => <p>Loading Editor...</p>,
});

const SEOTags = () => {
  return (
    <>
      <Col xs="12">
        <div className="main-divider">
          <div className="divider-body">
            <h6>SEO Tags</h6>
          </div>
        </div>
      </Col>
      <Col lg="6">
        <Label htmlFor="validationMetaTitle1">
          Meta Title<span className="txt-danger">*</span>
        </Label>
        <Input id="validationMetaTitle1" placeholder="Enter meta title" />
      </Col>
      <Col lg="6">
        <Label htmlFor="validationKeywords">
          Meta Keywords<span className="txt-danger">*</span>
          <span className="c-o-light">&nbsp;(In comma separated)</span>
        </Label>
        <Input id="validationKeywords" placeholder="Enter meta keywords" />
      </Col>
      <Col md="12">
        <Label>Meta Description</Label>
        <SimpleMdeReact
          id="editor_container"
          placeholder={YourContent}
          options={{ autofocus: true, spellChecker: false }}
        />
      </Col>
    </>
  );
};

export default SEOTags;

import CommonCardHeader from "@/components/shared/CommonCardHeader";
import CommonFileUpload from "@/components/shared/CommonFileUpload";
import { BlogEditTitle, Discard, Post } from "@/constants";
import { Button, Card, CardBody, Col, Form, Row } from "reactstrap";
import PostEditForm from "./PostEditForm";
import SEOTags from "./SEOTags";

const AddBlog = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={BlogEditTitle} />
        <CardBody className="add-post">
          <PostEditForm />
          <Form className="dropzone-secondary mb-4">
            <CommonFileUpload />
          </Form>
          <Row>
          <Form className="g-3 e-category row">
            <SEOTags />
          </Form>
          </Row>
          <div className="common-flex justify-content-end mt-3">
            <Button color="primary">{Post}</Button>
            <Button color="secondary">{Discard}</Button>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AddBlog;

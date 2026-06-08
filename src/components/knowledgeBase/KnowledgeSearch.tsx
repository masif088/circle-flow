import { FormEvent } from "react";
import { Search } from "react-feather";
import { Col, Form, FormGroup, Input } from "reactstrap";

const KnowledgeSearch = () => {
  const handleSearch = (e: FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <Col xs="12">
      <div className="knowledgebase-bg bg-1" />
      <div className="knowledgebase-search">
        <div>
          <h3>{"How Can I help you?"}</h3>
          <Form className="form-inline" onSubmit={handleSearch}>
            <FormGroup className="w-100 m-0">
              <Search />
              <Input className="w-100" type="text" placeholder="Type question here" plaintext />
            </FormGroup>
          </Form>
        </div>
      </div>
    </Col>
  );
};
export default KnowledgeSearch;

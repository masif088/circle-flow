import { FilterType } from "@/types/ecommerceType";
import React from "react";
import { Col, FormGroup, Input, Label, Row } from "reactstrap";

const Filter: React.FC<FilterType> = ({ ratingFilter, statusFilter, setRatingFilter, setStatusFilter }) => {
  return (
    <div className="top-body">
      <Row className="g-3">
        <Col auto>
          <FormGroup className="d-flex justify-content-center align-content-center">
            <Label className="mt-2 me-2">Rating</Label>
            <Input
              type="select"
              className="selectpicker search-picker"
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="">All</option>
              <option value="5">5 Star</option>
              <option value="4">4 Star</option>
              <option value="3">3 Star</option>
              <option value="2">2 Star</option>
              <option value="1">1 Star</option>
            </Input>
          </FormGroup>
        </Col>
        <Col auto>
          <FormGroup className="d-flex justify-content-center align-content-center">
            <Label className="mt-2 me-2">Status</Label>
            <Input
              type="select"
              className="selectpicker search-picker"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All</option>
              <option value="Approve">Approve</option>
              <option value="Reject">Reject</option>
            </Input>
          </FormGroup>
        </Col>
      </Row>
    </div>
  );
};

export default Filter;

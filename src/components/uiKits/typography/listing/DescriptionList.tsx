import { DescriptionListTitle } from "@/constants";
import { DescriptionListData } from "@/data/uiKits/Typography";
import React, { Fragment } from "react";
import { Col, Row } from "reactstrap";

const DescriptionList = () => {
  return (
    <Col md="12" xxl="6">
      <div className="card-wrapper border rounded-3 h-100">
        <h6 className="sub-title">{DescriptionListTitle}</h6>
        <Row tag="dl">
          {DescriptionListData.map((item, index) => (
            <Fragment key={index}>
              <Col sm="3" tag="dt" className={`${item.term.includes("Truncated") ? "text-truncate" : ""}`}>
                {item.term}
              </Col>
              <Col sm="9" tag="dd">
                {item.description}
              </Col>
            </Fragment>
          ))}
        </Row>
      </div>
    </Col>
  );
};

export default DescriptionList;

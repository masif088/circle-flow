import { RatingData } from "@/data/ecommerce/Products";
import React from "react";
import { Col, Progress, Row } from "reactstrap";
import ReviewProductModal from "./ReviewProductModal";
import ReviewPeople from "./ReviewPeople";

const WriteReview = () => {
  return (
    <div className="review-box">
      <Row className="g-4">
        <Col xl="6">
          <div className="product-rating-box">
            <Row>
              <Col xs="12">
                <div className="common-f-start mb-3">
                  <h5 className="main-product-rating">
                    4.5<i className="fa fa-star"></i>
                  </h5>
                  <h6 className="ms-3 c-o-light">5 Overall Rating</h6>
                </div>
              </Col>
              <Col xs="12">
                <div className="rating-box">
                  <ul>
                    {RatingData.map((item, index) => (
                      <li key={index}>
                        <div className="rating-list">
                          <h6>
                            {item.stars} <i className="fa fa-star"></i>
                          </h6>
                          <div className="progress">
                            <Progress bar value={item.percent}></Progress>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Col>
              <ReviewProductModal />
            </Row>
          </div>
        </Col>
        <ReviewPeople />
      </Row>
    </div>
  );
};

export default WriteReview;

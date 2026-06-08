import { RatingData } from "@/data/ecommerce/Products";
import React from "react";
import { AccordionBody, AccordionHeader, AccordionItem, Col, Progress, Row } from "reactstrap";

const SellerRatings = () => {
  return (
    <AccordionItem>
      <AccordionHeader targetId="2">Seller Ratings</AccordionHeader>
      <AccordionBody accordionId="2">
        <Row className="product-rating-box">
          <Col xs="12">
            <div className="common-space mb-3">
              <h5 className="main-product-rating">
                4.5/5<i className="fa fa-star"></i>
              </h5>
              <h6 className="ms-3 c-o-light">(58)</h6>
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
        </Row>
      </AccordionBody>
    </AccordionItem>
  );
};

export default SellerRatings;

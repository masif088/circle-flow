import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import { useState } from "react";
import { Rating } from "react-simple-star-rating";
import { Col, Row } from "reactstrap";

const HalfStarRating = () => {
  const [rating, setRating] = useState(2.5);

  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.HalfStarRating} bodyClass="half-star-rating">
        <Row>
          <Col xs="12">
            <div className="starrate">
              <span className="ctrl"></span>
              <span className="cont">
                <Rating
                  initialValue={rating}
                  onClick={(v) => setRating(v)}
                  size={40}
                  emptyIcon={<i className="fa fa-star-o fa-2x m-1"></i>}
                  fillIcon={<i className="fa fa-star fa-2x m-1"></i>}
                  allowFraction={true}
                  allowHover={true}
                />
              </span>
            </div>
          </Col>
          <Col xs="12" className="rating-result">
            {rating}
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default HalfStarRating;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";
import { Button, Col } from "reactstrap";

const ResetRating = () => {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    HandleRating(3);
  }, []);

  const HandleRating = (rate: number) => {
    setRating(rate);
  };

  const ResetRating = () => {
    setRating(0);
  };
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.ResetRating} bodyClass="reset-rating-wrapper">
        <div className="ratingCard reset-rating">
          <div className="common-flex star-box justify-content-center">
            <Rating
              initialValue={rating}
              emptyIcon={<i className="fa fa-star fa-2x m-2"></i>}
              fillIcon={<i className="fa fa-star fa-2x m-2"></i>}
              onClick={HandleRating}
              transition
              allowHover={true}
            />
          </div>
          <div className="buttonContainer">
            <Button onClick={ResetRating} color="primary" className="reset-btn">
              {"Reset"}
            </Button>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ResetRating;

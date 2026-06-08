import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import { useEffect, useState } from "react";
import { Col } from "reactstrap";

const StarRating = () => {
  const [activeStars, setActiveStars] = useState(0);

  useEffect(() => {
    handleStarClick();
  }, []);

  const handleStarClick = (index: number = 2) => {
    setActiveStars(index + 1);
  };
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.StarRating}>
        <div className="main-star-rating">
          <div className="common-flex star-box justify-content-center">
            {[...Array(5)].map((_, index) => (
              <i
                className={`fa fa-star ${index < activeStars ? "active" : ""}`}
                key={index}
                onClick={() => handleStarClick(index)}
              ></i>
            ))}
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default StarRating;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import { useEffect, useState } from "react";
import { Col, Input, Label } from "reactstrap";

const StarMessageRating = () => {
  const [, setActiveStars] = useState(0);

  useEffect(() => {
    handleStarClick();
  }, []);

  const handleStarClick = (index: number = 2) => {
    setActiveStars(index + 1);
  };
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.StarMessageRating}>
        <div className="msg-emojis-wrapper">
          <div className="star-widget">
            <Input id="rate-5" type="radio" name="rating" />
            <Label className="fa fa-star" htmlFor="rate-5"></Label>
            <Input id="rate-4" type="radio" name="rating" />
            <Label className="fa fa-star" htmlFor="rate-4"></Label>
            <Input id="rate-3" type="radio" name="rating" />
            <Label className="fa fa-star" htmlFor="rate-3"></Label>
            <Input id="rate-2" type="radio" name="rating" />
            <Label className="fa fa-star" htmlFor="rate-2"></Label>
            <Input id="rate-1" type="radio" name="rating" />
            <Label className="fa fa-star" htmlFor="rate-1"></Label>
            <form action="#">
              <header></header>
            </form>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default StarMessageRating;

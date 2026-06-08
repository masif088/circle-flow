import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import { Col, Input, Label } from "reactstrap";

const AnimatedHeartRating = () => {
  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.AnimatedHeartRating}>
        <div className="heart-rating">
          <div className="rating-system3">
            <Input id="star5_3" type="radio" name="rate3" />
            <Label htmlFor="star5_3"></Label>
            <Input id="star4_3" type="radio" name="rate3" />
            <Label htmlFor="star4_3"></Label>
            <Input id="star3_3" type="radio" name="rate3" />
            <Label htmlFor="star3_3"></Label>
            <Input id="star2_3" type="radio" name="rate3" />
            <Label htmlFor="star2_3"></Label>
            <Input id="star1_3" type="radio" name="rate3" />
            <Label className="ms-1" htmlFor="star1_3"></Label>
            <div className="rating-text"></div>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default AnimatedHeartRating;

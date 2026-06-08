import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, SliderEmojiRatingData } from "@/data/bonusUi/Rating";
import { useState } from "react";
import { Rating } from "react-simple-star-rating";
import { Col, Input } from "reactstrap";

const SliderEmojiRating = () => {
  const [rating, setRating] = useState(1);
  const handleChange = (rate: number) => {
    setRating(rate);
  };

  const index = Math.ceil(rating) - 1;
  const current = SliderEmojiRatingData[index];

  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.SliderEmojiRating} bodyClass="rating-stars-2">
        <div className="emoji-rating">
          {SliderEmojiRatingData.map((_, i) => (
            <Input
              key={`radio-${i}`}
              id={`star-${i + 1}`}
              type="radio"
              name="rate"
              checked={rating === i + 1}
              readOnly
            />
          ))}

          <div className="common-align flex-column">
            <div className="outer-emoji">
              <ul className="emojis">
                {SliderEmojiRatingData.map((item, i) => (
                  <li key={`emoji-${i}`} className={i === 0 ? "slide-emoji" : ""}>
                    <i className={`icofont icofont-emo-${item.icon}`}></i>
                  </li>
                ))}
              </ul>
            </div>
            <div className="stars">
              <Rating
                onClick={handleChange}
                initialValue={rating}
                allowFraction={false}
                emptyIcon={<i className="fa fa-star fs-4 m-1"></i>}
                fillIcon={<i className="fa fa-star fs-4 m-1"></i>}
              />
            </div>
          </div>

          <div className="main-emoji-text">
            <span>{current.message}</span>
            <span>{rating} out of 5</span>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default SliderEmojiRating;

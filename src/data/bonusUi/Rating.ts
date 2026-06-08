import { RatingData } from "@/types/bonusUi";

export const CardHeaderData = {
  StarRating: {
    title: "Star Rating",
    subTitle: `Use<code> main-star-rating</code> class to set default rating.`,
  },
  StrokeStarRating: {
    title: "Stroke Star Rating",
    subTitle: `Use<code> star-box1</code> class to set stroke rating.`,
  },
  StarMessageRating: {
    title: "Star with Message Rating",
    subTitle: `Use<code> msg-emojis-wrapper</code> class to set star with message rating.`,
  },
  ResetRating: {
    title: "Reset Rating",
    subTitle: `Use<code> reset-rating</code> class to set and reset rating.`,
  },
  SliderEmojiRating: {
    title: "Slider Emoji Rating",
    subTitle: `Use<code> stars</code> class to set slider emoji ratings.`,
  },
  RangeRating: {
    title: "Range Rating",
    subTitle: `Use<code> emoji__face</code> class to set all expression of emoji.`,
  },
  HalfStarRating: {
    title: "Half Star Rating",
    subTitle: `Use<code> half-star-rating</code> class to set a half rating for any star.`,
  },
  AnimatedRating: {
    title: "Animated Rating",
    subTitle: `Use <code>angry, sad, ok, good, happy</code> classes to set emoji ratings.`,
  },
  AnimatedHeartRating: {
    title: "Animated Heart Rating",
    subTitle: `Use<code> rating-system3</code> class to set heart with message rating.`,
  },
};

export const SliderEmojiRatingData: RatingData[] = [
  { icon: "angry", class: "slide-emoji", message: "We have observed unacceptable behavior." },
  { icon: "expressionless", message: "Your request cannot be processed." },
  { icon: "slightly-smile", message: "No issues detected" },
  { icon: "heart-eyes", message: "Thank you for your ongoing assistance." },
  { icon: "laughing", message: "Task successfully finished." },
];

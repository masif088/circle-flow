import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import { useEffect, useRef, useState } from "react";
import { Col } from "reactstrap";

const getHueValues = (value: number) => {
  if (value <= 1) return { hue1: 11, hue2: 341 };
  if (value <= 2) return { hue1: 35, hue2: 5 };
  if (value <= 3) return { hue1: 59, hue2: 24 };
  if (value <= 4) return { hue1: 83, hue2: 53 };
  return { hue1: 109, hue2: 79 };
};

const RangeRating = () => {
  const [value, setValue] = useState(2.4);
  const rightEyeRef = useRef<HTMLDivElement>(null);
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const mouthLowerRef = useRef<HTMLDivElement>(null);
  const mouthUpperRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const face = faceRef.current;
    if (!face) return;

    const { hue1, hue2 } = getHueValues(value);
    face.style.setProperty("--face-hue1", hue1.toString());
    face.style.setProperty("--face-hue2", hue2.toString());

    const progress = value / 5;

    const elements = [
      { ref: rightEyeRef.current, name: "right-eye" },
      { ref: leftEyeRef.current, name: "left-eye" },
      { ref: mouthLowerRef.current, name: "mouth-lower" },
      { ref: mouthUpperRef.current, name: "mouth-upper" },
    ];

    elements.forEach(({ ref: el, name }) => {
      if (el) {
        el.style.animation = "none";
        void el.offsetHeight;
        el.style.animation = `${name} 1s linear`;
        el.style.animationDelay = `-${progress}s`;
        el.style.animationPlayState = "paused";
        el.style.animationFillMode = "both";

        if (name === "mouth-lower" || name === "mouth-upper") {
          el.style.left = "50%";
          el.style.transform = "translateX(-50%)";
        }
      }
    });

    const percent = (value / 5) * 100;
    document.documentElement.style.setProperty("--input-hue", hue1.toString());
    document.documentElement.style.setProperty("--percent", `${percent}%`);
  }, [value]);

  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.RangeRating} bodyClass="rating_expression">
        <form className="emoji">
          <label htmlFor="face-rating" className="emoji__label">
            Rate your experience?
          </label>
          <div className="emoji__face" ref={faceRef}>
            <div className="emoji__face-right-eye" ref={rightEyeRef}></div>
            <div className="emoji__face-left-eye" ref={leftEyeRef}></div>
            <div className="emoji__face-mouth-lower" ref={mouthLowerRef}></div>
            <div className="emoji__face-mouth-upper" ref={mouthUpperRef}></div>
          </div>
          <input
            className="emoji__input emoji_slider"
            id="face-rating"
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
        </form>
      </CommonCardWrapper>
    </Col>
  );
};

export default RangeRating;

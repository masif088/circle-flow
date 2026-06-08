import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Rating";
import SvgIcon from "@/utils/SvgIcon";
import React, { useState } from "react";
import { Col } from "reactstrap";

const emojis = ["angry", "sad", "ok", "good", "happy"];

const AnimatedRating: React.FC = () => {
  const [selected, setSelected] = useState<string>("good");

  return (
    <Col xxl="4" md="6">
      <CommonCardWrapper heading={CardHeaderData.AnimatedRating} bodyClass="rating_expression">
        <div className="rating-container">
          <ul className="feedback">
            {emojis.map((emoji) => (
              <li
                key={emoji}
                className={`${emoji} me-0 ${selected === emoji ? "active" : ""}`}
                onClick={() => setSelected(emoji)}
              >
                <div>
                  {(emoji === "angry" || emoji === "sad" || emoji === "good" || emoji === "happy") && (
                    <>
                      <SvgIcon className="eye left" iconId="eye" />
                      <SvgIcon className="eye right" iconId="eye" />
                    </>
                  )}
                  {(emoji === "angry" || emoji === "sad" || emoji === "good") && (
                    <SvgIcon className="mouth" iconId="mouth" />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default AnimatedRating;

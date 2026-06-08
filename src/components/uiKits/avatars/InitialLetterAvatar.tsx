import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderItems, HighlightLetterItems } from "@/data/uiKits/Avatar";
import { Col } from "reactstrap";

const InitialLetterAvatar = () => {
  return (
    <Col lg="4">
      <CommonCardWrapper
        heading={CardHeaderItems.InitialLetterAvatar}
        bodyClass="common-align flex-column align-items-start align-items-lg-center"
      >
        <div className="letter-avatar">
          {HighlightLetterItems.map((item, index) => (
            <h6 key={index} className={item.className}>
              {item.text}
            </h6>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default InitialLetterAvatar;

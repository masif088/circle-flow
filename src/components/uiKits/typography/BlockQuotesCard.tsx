import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BlockQuotesListItems, CardHeaderItems } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const BlockQuotesCard = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderItems.BlockQuotesCard} className="overflow-hidden">
        {BlockQuotesListItems &&
          BlockQuotesListItems.map((item, index) => (
            <div key={index} className={`figure d-block dark-blockquote ${item.class ? item.class : ""}`}>
              <blockquote className="blockquote light-card mb-2">
                <p className="mb-0">{item.text}</p>
                <span className="blockquote-footer pt-3">{item.footer}</span>
              </blockquote>
            </div>
          ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default BlockQuotesCard;

import { QuickQuestionsTitle } from "@/constants";
import { FaqQuestionsData } from "@/data/FAQ";
import { Fragment } from "react";
import { Col, Row } from "reactstrap";
import FaqRightSide from "../faqRightSide/FaqRightSide";
import AccordionCard from "./AccordionCard";

const QuickQuestions = () => {
  return (
    <Col lg="12">
      <div className="header-faq">
        <h5>{QuickQuestionsTitle}</h5>
      </div>
      <Row className="default-according style-1 faq-accordion">
        <Col xl="8" lg="6" md="7">
          {FaqQuestionsData.map((item, i) => (
            <Fragment key={i}>
              {item.subTitle && (
                <div className="faq-title">
                  <h6>{item.subTitle}</h6>
                </div>
              )}
              {FaqQuestionsData[i].titles.map((item, id) => (
                <AccordionCard key={id} item={item} />
              ))}
            </Fragment>
          ))}
        </Col>
        <FaqRightSide />
      </Row>
    </Col>
  );
};
export default QuickQuestions;

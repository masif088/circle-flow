import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, OutlineAccordionList } from "@/data/uiKits/Accordion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "react-feather";
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col } from "reactstrap";

const OutlineAccordion = () => {
  const [open, setOpen] = useState("");
  const toggle = (id: string) => (open === id ? setOpen("") : setOpen(id));

  return (
    <Col xl="6" sm="12">
      <CommonCardWrapper heading={CardHeaderData.OutlineAccordion}>
        <Accordion open={open} toggle={toggle} className="dark-accordion">
          {OutlineAccordionList.map((item, index) => (
            <AccordionItem key={index} className="accordion-wrapper">
              <AccordionHeader targetId={item.id}>
                <span className="txt-primary">
                  {item.accordionHeading}
                  {open === item.id ? <ChevronUp className="svg-color" /> : <ChevronDown className="svg-color" />}
                </span>
              </AccordionHeader>
              <AccordionBody accordionId={item.id}>{item.bodyText}</AccordionBody>
            </AccordionItem>
          ))}
        </Accordion>
      </CommonCardWrapper>
    </Col>
  );
};
export default OutlineAccordion;

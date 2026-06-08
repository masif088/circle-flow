import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AccordionList, CardHeaderData } from "@/data/uiKits/Accordion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "react-feather";
import { AccordionBody, AccordionHeader, AccordionItem, Col, UncontrolledAccordion } from "reactstrap";

const SimpleAccordion = () => {
  const [open, setOpen] = useState<string>("0");
  const toggle = (id: string) => (open === id ? setOpen("") : setOpen(id));
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.SimpleAccordion}>
        <UncontrolledAccordion stayOpen toggle={toggle} className="dark-accordion">
          {AccordionList.map((item, index) => (
            <AccordionItem key={index}>
              <AccordionHeader targetId={item.id} className="bg-light-primary">
                <span className="txt-primary">
                  {item.accordionHeading}
                  {open === item.id ? <ChevronUp className="svg-color" /> : <ChevronDown className="svg-color" />}
                </span>
              </AccordionHeader>
              <AccordionBody accordionId={item.id}>
                {typeof item.bodyText === "string" ? (
                  <p dangerouslySetInnerHTML={{ __html: item.bodyText }} />
                ) : (
                  <p>{item.bodyText}</p>
                )}
              </AccordionBody>
            </AccordionItem>
          ))}
        </UncontrolledAccordion>
      </CommonCardWrapper>
    </Col>
  );
};
export default SimpleAccordion;

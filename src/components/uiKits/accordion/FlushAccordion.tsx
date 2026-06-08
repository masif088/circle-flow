import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, FlushData } from "@/data/uiKits/Accordion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "react-feather";
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col } from "reactstrap";

const FlushAccordion = () => {
  const [open, setOpen] = useState<string>("1");
  const toggle = (id: string) => (open === id ? setOpen("") : setOpen(id));
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.FlushAccordion}>
        <Accordion open={open} toggle={toggle} className="dark-accordion" flush={true}>
          {FlushData.map((item, index) => (
            <AccordionItem key={index}>
              <AccordionHeader targetId={item.id} className="bg-light-secondary">
                <span className="txt-secondary">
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
        </Accordion>
      </CommonCardWrapper>
    </Col>
  );
};
export default FlushAccordion;

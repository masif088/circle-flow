import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, IconDemoData } from "@/data/uiKits/Accordion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "react-feather";
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col } from "reactstrap";

const IconAccordion = () => {
  const [open, setOpen] = useState("");
  const toggle = (id: string) => (id !== open ? setOpen(id) : setOpen(""));
  return (
    <Col xl="6" sm="12">
      <CommonCardWrapper heading={CardHeaderData.IconAccordion} bodyClass="accordion-border icons-accordion">
        <Accordion className="dark-accordion" open={open} toggle={toggle}>
          {IconDemoData &&
            IconDemoData.map((item, index) => (
              <AccordionItem key={index}>
                <AccordionHeader className="gap-2 bg-light-secondary txt-secondary" targetId={item.id}>
                  <span className="txt-secondary">
                    {item.icon} {item.head}
                    {open === item.id ? <ChevronUp className="svg-color" /> : <ChevronDown className="svg-color" />}
                  </span>
                </AccordionHeader>
                <AccordionBody accordionId={item.id}>{item.text}</AccordionBody>
              </AccordionItem>
            ))}
        </Accordion>
      </CommonCardWrapper>
    </Col>
  );
};
export default IconAccordion;

import { Filters } from "@/constants";
import { CompaniesAccordionData } from "@/data/Jobs";
import { useState } from "react";
import { Accordion, AccordionItem, Button, Card, CardBody, CardHeader, Col } from "reactstrap";
import CompaniesLeftSidebar from "./CompaniesLeftSidebar";

const LeftSide = () => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [open, setOpen] = useState("1");
  const toggle = (id: string) => {
    if (open === id) {
      setOpen("");
    } else {
      setOpen(id);
    }
  };

  return (
    <Col xl="3" className="xl-4 box-col-12">
      <div className="md-sidebar">
        <Button color="primary" className="md-sidebar-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>
          {Filters}
        </Button>
        <div className={`md-sidebar-aside job-sidebar custom-scrollbar ${filtersOpen ? "open" : ""}`}>
          <Card>
            <CardHeader>
              <h5>{Filters}</h5>
            </CardHeader>
            <CardBody className="filter-companies">
              <Accordion open={open} toggle={toggle}>
                {CompaniesAccordionData.map((items) => (
                  <AccordionItem key={items.id}>
                    <CompaniesLeftSidebar items={items} setOpen={toggle} open={open} />
                  </AccordionItem>
                ))}
              </Accordion>
            </CardBody>
          </Card>
        </div>
      </div>
    </Col>
  );
};
export default LeftSide;

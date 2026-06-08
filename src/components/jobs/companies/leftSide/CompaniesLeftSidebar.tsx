import { AccordionCardProps } from "@/types/commonType";
import { ChevronDown, ChevronUp } from "react-feather";
import { Rating } from "react-simple-star-rating";
import { AccordionBody, AccordionHeader, Input, Label } from "reactstrap";

const CompaniesLeftSidebar: React.FC<AccordionCardProps> = ({ items, open, setOpen }) => {
  return (
    <>
      <AccordionHeader tag={"h2"} targetId={`${items.id}`} onToggle={() => setOpen?.(`${items.id}`)}>
        {items.heading}
        {open === `${items.id}` ? <ChevronUp /> : <ChevronDown />}
      </AccordionHeader>
      <div className="accordion-collapse collapse show">
        <AccordionBody accordionId={`${items.id}`}>
          <div className="product-filter">
            <div className="checkbox-animated mt-0">
              {items.data.map((element, i) =>
                !(items.id % 2 == 0) ? (
                  <div key={i} className="form-check">
                    <Input className="checkbox_animated" id={element.id} type="checkbox" />
                    <Label check htmlFor={element.id}>
                      {items.rating ? (
                        <>
                          <span className="common-flex">
                            <Rating initialValue={parseInt(element.title)} size={18} readonly />
                          </span>
                          {element.title && <span className="number">{`(${element.title} star)`}</span>}
                        </>
                      ) : (
                        <>
                          <span>{element.title}</span>
                          {element.number && <span className="number">{element.number}</span>}
                        </>
                      )}
                    </Label>
                  </div>
                ) : (
                  <Label key={i} className="d-block" htmlFor={element.id}>
                    <Input className="checkbox_animated" id={element.id} type="checkbox" /> {element.title}
                  </Label>
                )
              )}
            </div>
          </div>
        </AccordionBody>
      </div>
    </>
  );
};
export default CompaniesLeftSidebar;

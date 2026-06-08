import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ListGroupScrollspyItem } from "@/data/bonusUi/Scrollspy";
import { useEffect, useState } from "react";
import { Element, Link } from "react-scroll";
import { Col, ListGroup, Row } from "reactstrap";

const ListGroupScrollSpy = () => {
  const [activeItem, setActiveItem] = useState("");

  useEffect(() => {
    const container = document.getElementById("scrollspy-list-container");
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;
      const bottomThreshold = 5;
      let foundId = "";

      if (scrollTop + clientHeight >= scrollHeight - bottomThreshold) {
        const last = ListGroupScrollspyItem[ListGroupScrollspyItem.length - 1];
        if (last?.id && activeItem !== last.id) {
          setActiveItem(last.id);
        }
        return;
      }

      const offsetTop = container.getBoundingClientRect().top;

      for (const section of ListGroupScrollspyItem) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.getBoundingClientRect().top - offsetTop;
          if (top <= 10) {
            foundId = section.id;
          }
        }
      }

      if (foundId && foundId !== activeItem) {
        setActiveItem(foundId);
      }
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, [activeItem]);

  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.ListGroupScrollSpy}>
        <Row className="gy-3">
          <Col sm="4">
            <ListGroup id="list-example">
              {ListGroupScrollspyItem.map(({ id, title }) => (
                <Link
                  key={id}
                  to={id}
                  spy={true}
                  smooth={true}
                  offset={-10}
                  duration={500}
                  containerId="scrollspy-list-container"
                  isDynamic={true}
                  ignoreCancelEvents={false}
                  onSetActive={() => setActiveItem(id)}
                  className={`list-group-item list-group-item-action ${activeItem === id ? "active" : ""}`}
                >
                  {title}
                </Link>
              ))}
            </ListGroup>
          </Col>
          <Col sm="8">
            <div id="scrollspy-list-container" className="scrollspy-example-3 custom-scrollbar">
              {ListGroupScrollspyItem.map(({ id, title, content }) => (
                <Element key={id} name={id} id={id}>
                  <h6 className="mb-1">{title}</h6>
                  <p className="mb-3">{content}</p>
                </Element>
              ))}
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default ListGroupScrollSpy;

import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, CustomScrollspyItems } from "@/data/bonusUi/Scrollspy";
import { useEffect, useState } from "react";
import { Element, Link } from "react-scroll";
import { Col, Nav, Row } from "reactstrap";

const CustomScrollSpy = () => {
  const [activeItem, setActiveItem] = useState(CustomScrollspyItems[0]?.id || "");

  useEffect(() => {
    const container = document.getElementById("custom-scrollspy-container");
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;
      const bottomThreshold = 5;
      let foundId = "";

      if (scrollTop + clientHeight >= scrollHeight - bottomThreshold) {
        const last = CustomScrollspyItems[CustomScrollspyItems.length - 1];
        if (last?.id && activeItem !== last.id) {
          setActiveItem(last.id);
        }
        return;
      }

      const offsetTop = container.getBoundingClientRect().top;

      for (const section of CustomScrollspyItems) {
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
    return () => container.removeEventListener("scroll", handleScroll);
  }, [activeItem]);

  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.CustomScrollSpy} bodyClass="nested-scrollspy custom-scrollspy-section">
        <Row className="gy-3">
          <Col xxl="2" md="3" sm="4">
            <Nav vertical pills id="navbar-scrollspy4" className="pe-4">
              {CustomScrollspyItems.map(({ id, title }) => (
                <Link
                  key={id}
                  to={id}
                  spy={true}
                  smooth={true}
                  offset={-10}
                  duration={300}
                  containerId="custom-scrollspy-container"
                  className={`nav-link position-relative ${activeItem === id ? "active" : ""}`}
                  onClick={() => setActiveItem(id)}
                >
                  {title}
                  <div className="custom-arrow" />
                </Link>
              ))}
            </Nav>
          </Col>
          <Col xxl="10" md="9" sm="8">
            <div id="custom-scrollspy-container" className="scrollspy-example-5 custom-scrollbar">
              {CustomScrollspyItems.map(({ id, title, content }) => (
                <Element id={id} name={id} key={id} className="common-p-space">
                  <h5>{title}</h5>
                  {content}
                </Element>
              ))}
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default CustomScrollSpy;

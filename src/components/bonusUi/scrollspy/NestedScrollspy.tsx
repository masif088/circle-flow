import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, NestedScrollspyItem } from "@/data/bonusUi/Scrollspy";
import SvgIcon from "@/utils/SvgIcon";
import { Fragment, useEffect, useState } from "react";
import { Element, Link } from "react-scroll";
import { Col, Nav, Row } from "reactstrap";

const NestedScrollSpy = () => {
  const [activeItem, setActiveItem] = useState(NestedScrollspyItem[0]?.id || "");

  useEffect(() => {
    const container = document.getElementById("nested-scroll-container");
    if (!container) return;

    const flatSections = NestedScrollspyItem.flatMap((item) => (item.children ? [item, ...item.children] : [item]));

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;
      const bottomThreshold = 5;
      let foundId = "";

      if (scrollTop + clientHeight >= scrollHeight - bottomThreshold) {
        const last = flatSections[flatSections.length - 1];
        if (last?.id && activeItem !== last.id) {
          setActiveItem(last.id);
        }
        return;
      }

      const offsetTop = container.getBoundingClientRect().top;

      for (const section of flatSections) {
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

  const renderNavLinks = (items: typeof NestedScrollspyItem, isChild = false) => (
    <Nav pills className="flex-column">
      {items.map(({ id, title, children }) => (
        <Fragment key={id}>
          <Link
            to={id}
            spy={true}
            smooth={true}
            offset={-80}
            duration={300}
            containerId="nested-scroll-container"
            className={`nav-link ${isChild ? "ms-3 my-1" : ""} ${activeItem === id ? "active" : ""}`}
          >
            {title}
          </Link>
          {children && renderNavLinks(children, true)}
        </Fragment>
      ))}
    </Nav>
  );

  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.NestedScrollspy} bodyClass="nested-scrollspy">
        <Row className="g-4">
          <Col xxl="3" lg="4" md="5">
            <Nav className="h-100 nested-scrollspy-menu flex-column align-items-stretch" id="navbar-scrollspy2">
              {renderNavLinks(NestedScrollspyItem)}
            </Nav>
          </Col>
          <Col xxl="9" lg="8" md="7">
            <div id="nested-scroll-container" className="scrollspy-example-2 custom-scrollbar">
              {NestedScrollspyItem.map(({ id, title, children, content, icon }) => (
                <Element name={id} id={id} key={id}>
                  <h5>{title}</h5>
                  <div className="common-align gap-3">
                    {icon && (
                      <div className="flex-shrink-0">
                        <SvgIcon iconId={icon} />
                      </div>
                    )}
                    <div className="flex-grow-1">
                      <p>{content}</p>
                    </div>
                  </div>
                  {children?.map((child) => (
                    <Element name={child.id} id={child.id} key={child.id}>
                      <h6>{child.title}</h6>
                      <p>{child.content}</p>
                    </Element>
                  ))}
                </Element>
              ))}
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default NestedScrollSpy;

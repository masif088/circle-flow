import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { BottomData, BottomTabData, CardHeaderData } from "@/data/uiKits/Tabs";
import { faCircleArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const BottomTabs = () => {
  const [basicTab, setBasicTab] = useState("1");

  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.BottomTabs}>
        <div className="bg-navbar bottom-navbar">
          <TabContent activeTab={basicTab}>
            {BottomTabData.map((item, index) => (
              <TabPane key={index} className={`${basicTab === item.id ? "show" : ""}`} tabId={item.id}>
                <div className="common-flex">
                  <Image src={`${ImagePath}/${item.image}`} alt={item.alt} width={20} height={20} unoptimized />
                  <h5>{item.title}</h5>
                </div>
                {item.paragraphs.map((para, idx) => (
                  <div className="tab-paragraph" key={idx}>
                    <i className="fa fa-circle-arrow-right"></i>
                    <FontAwesomeIcon icon={faCircleArrowRight} />
                    <p>{para}</p>
                  </div>
                ))}
              </TabPane>
            ))}
          </TabContent>
          <Nav pills className="nav-primary mb-3">
            {BottomData.map((item, index) => (
              <NavItem key={index}>
                <NavLink
                  className={`${basicTab === `${index + 1}` ? "active" : ""}`}
                  href={item.href}
                  onClick={() => setBasicTab(`${index + 1}`)}
                >
                  <Image
                    src={`${ImagePath}/${item.image}`}
                    alt={item.alt || "button"}
                    width={20}
                    height={20}
                    unoptimized
                  />
                  {item.title}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default BottomTabs;

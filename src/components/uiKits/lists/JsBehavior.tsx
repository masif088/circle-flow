import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, JsBehaviorListData, JsBehaviorNavData } from "@/data/uiKits/List";
import { useState } from "react";
import { Col, ListGroup, ListGroupItem, Row, TabContent, TabPane } from "reactstrap";

const JsBehavior = () => {
  const [activeList, setActiveList] = useState("1");
  return (
    <Col sm="12" xl="12">
      <CommonCardWrapper heading={CardHeaderData.JsBehavior}>
        <Row>
          <Col sm="4">
            <ListGroup>
              {JsBehaviorNavData.map((item, index) => (
                <ListGroupItem
                  key={index}
                  action
                  className={activeList === `${index + 1}` ? "active bg-primary" : ""}
                  onClick={() => setActiveList(`${index + 1}`)}
                >
                  {item}
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
          <Col sm="8">
            <TabContent activeTab={activeList}>
              {JsBehaviorListData &&
                JsBehaviorListData.map((item, index) => (
                  <TabPane
                    className={`${item.class} ${activeList === item.id ? "show" : ""}`}
                    tabId={item.id}
                    key={index}
                  >
                    {item.htmlText}
                  </TabPane>
                ))}
            </TabContent>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default JsBehavior;

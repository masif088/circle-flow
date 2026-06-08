import { Business, Favourites, FollowUp, Holidays, Ideas, Important } from "@/constants";
import { ContactOrganizationApi, ContactPersonalApi } from "@/data/Contacts";
import { RightContactAsideProp } from "@/types/contact";
import { useState } from "react";
import { Card, Col, TabContent, TabPane } from "reactstrap";
import EmptyData from "./common/EmptyData";
import CommonTab from "./commonTab";
import HistoryCard from "./historyCard";

export default function RightContactAside({ activeTab }: RightContactAsideProp) {
  const [showHistory, setShowHistory] = useState(false);
  const historyToggle = () => {
    setShowHistory(!showHistory);
  };

  return (
    <Col xxl={9} md={12} className="box-col-12">
      <div className="email-right-aside bookmark-tabcontent contacts-tabs">
        <Card className="email-body radius-left dark-contact">
          <div className="ps-0">
            <TabContent activeTab={activeTab}>
              <TabPane tabId={1}>
                <CommonTab historyToggle={historyToggle} data={ContactPersonalApi} tabType="personal" />
              </TabPane>
              <TabPane tabId={2}>
                <CommonTab historyToggle={historyToggle} data={ContactOrganizationApi} tabType="organization" />
              </TabPane>
              <TabPane tabId={3}>
                <EmptyData title={FollowUp} />
              </TabPane>
              <TabPane tabId={4}>
                <EmptyData title={Favourites} />
              </TabPane>
              <TabPane tabId={5}>
                <EmptyData title={Ideas} />
              </TabPane>
              <TabPane tabId={6}>
                <EmptyData title={Important} />
              </TabPane>
              <TabPane tabId={7}>
                <EmptyData title={Business} />
              </TabPane>
              <TabPane tabId={8}>
                <EmptyData title={Holidays} />
              </TabPane>
              {showHistory && <HistoryCard historyToggle={historyToggle} showHistory={showHistory} />}
            </TabContent>
          </div>
        </Card>
      </div>
    </Col>
  );
}

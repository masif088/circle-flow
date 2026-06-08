import { SocialAppTabContentProp } from "@/types/socialApp";
import { Row, TabContent, TabPane } from "reactstrap";
import AboutTab from "./aboutTab/AboutTab";
import AllCards from "./friends/AllCards";
import PhotosTab from "./PhotosTab";
import TimelineTab from "./timelineTab/TimelineTab";

const SocialAppTabContent: React.FC<SocialAppTabContentProp> = ({ activeTab }) => {
  return (
    <TabContent activeTab={activeTab} className="tab-content">
      <TabPane tabId={1}>
        <TimelineTab />
      </TabPane>
      <TabPane tabId={2}>
        <AboutTab />
      </TabPane>
      <TabPane tabId={3}>
        <Row className="social-friends">
          <AllCards />
        </Row>
      </TabPane>
      <TabPane tabId={4}>
          <PhotosTab />
      </TabPane>
    </TabContent>
  );
};

export default SocialAppTabContent;

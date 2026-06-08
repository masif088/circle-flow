import { SearchTabContentProp } from "@/types/searchResult";
import { TabContent, TabPane } from "reactstrap";
import AllTabs from "./AllTabs";
import AudiosTab from "./audiosTab";
import PagesSort from "./Pages";
import PhotosTab from "./PhotosTab";
import SettingsTab from "./SettingsTab";
import VideoTabs from "./VideoTabs";

const SearchTabContent: React.FC<SearchTabContentProp> = ({ activeTab }) => {
  return (
    <TabContent activeTab={activeTab}>
      <TabPane tabId={1} className="search-links">
        <AllTabs />
      </TabPane>
      <TabPane tabId={2}>
        <PhotosTab />
        <PagesSort pageClass="end" />
      </TabPane>
      <TabPane tabId={3}>
        <VideoTabs />
      </TabPane>
      <TabPane tabId={4}>
        <AudiosTab />
      </TabPane>
      <TabPane tabId={5}>
        <SettingsTab />
      </TabPane>
    </TabContent>
  );
};

export default SearchTabContent;

import { useCallback, useState } from "react";
import { Card, CardBody, Col, TabContent, TabPane } from "reactstrap";
import CommonProjectHeader from "../../common/CommonProjectHeader";
import RecentActivityNav from "./RecentActivityNav";
import RecentActivityCom from "./RecentActivityCom";
import { ActivityUpdatesFrd, ActivityUpdatesMon, ActivityUpdatesSun, ActivityUpdatesThu, ActivityUpdatesTue, ActivityUpdatesWed } from "@/data/Projects";

const RecentActivity = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <Col xxl="4" className="recent-xl-50 order-xxl-0 order-sm-3 box-col-12 box-ord-3">
      <Card>
        <CommonProjectHeader title="Recent Activity" subTitle="23, April 2024" view="task" />
        <CardBody className="activity-wrapper pt-0">
          <RecentActivityNav activeCallBack={activeCallBack} steps={steps} />
          <TabContent activeTab={steps}>
            <TabPane tabId={1}>
              <RecentActivityCom data={ActivityUpdatesSun} />
            </TabPane>
            <TabPane tabId={2}>
              <RecentActivityCom data={ActivityUpdatesMon} />
            </TabPane>
            <TabPane tabId={3}>
              <RecentActivityCom data={ActivityUpdatesTue} />
            </TabPane>
            <TabPane tabId={4}>
              <RecentActivityCom data={ActivityUpdatesWed} />
            </TabPane>
            <TabPane tabId={5}>
              <RecentActivityCom data={ActivityUpdatesThu} />
            </TabPane>
            <TabPane tabId={6}>
              <RecentActivityCom data={ActivityUpdatesFrd} />
            </TabPane>
          </TabContent>
        </CardBody>
      </Card>
    </Col>
  );
};
export default RecentActivity;

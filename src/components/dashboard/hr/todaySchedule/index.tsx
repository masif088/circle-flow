import { useCallback, useState } from "react";
import { Button, Card, CardBody, CardHeader, Col, TabContent, TabPane } from "reactstrap";
import TodayScheduleCom from "./TodayScheduleCom";
import TodayScheduleNav from "./TodayScheduleNav";
import {
  ActivityUpdatesFrd,
  ActivityUpdatesMon,
  ActivityUpdatesSat,
  ActivityUpdatesSun,
  ActivityUpdatesThu,
  ActivityUpdatesTue,
  ActivityUpdatesWed,
} from "@/data/dashboard/Hr";
import { Href } from "@/constants";

const TodaySchedule = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <Col xs="12">
      <Card className="schedule-calender">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Today&apos;s Schedule</h5>
            <div className="card-header-right-icon">
              <Button color="transparent" className="f-w-500" href={Href}>
                + Add
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <TodayScheduleNav activeCallBack={activeCallBack} steps={steps} />
          <TabContent activeTab={steps}>
            <TabPane tabId={1}>
              <TodayScheduleCom data={ActivityUpdatesMon} />
            </TabPane>
            <TabPane tabId={2}>
              <TodayScheduleCom data={ActivityUpdatesTue} />
            </TabPane>
            <TabPane tabId={3}>
              <TodayScheduleCom data={ActivityUpdatesWed} />
            </TabPane>
            <TabPane tabId={4}>
              <TodayScheduleCom data={ActivityUpdatesThu} />
            </TabPane>
            <TabPane tabId={5}>
              <TodayScheduleCom data={ActivityUpdatesFrd} />
            </TabPane>
            <TabPane tabId={6}>
              <TodayScheduleCom data={ActivityUpdatesSat} />
            </TabPane>
            <TabPane tabId={7}>
              <TodayScheduleCom data={ActivityUpdatesSun} />
            </TabPane>
          </TabContent>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TodaySchedule;

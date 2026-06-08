import { WizardNavProps } from "@/types/forms";
import React from "react";
import { TabContent, TabPane } from "reactstrap";
import FinishForm from "../../../common/FinishForm";
import BusinessSettingsForm from "./BusinessSettingsForm";
import ChooseAccount from "./ChooseAccount";
import ContactDetailsForm from "./ContactDetailsForm";
import PayDetailsForm from "./PayDetailsForm";

const BusinessTabContent: React.FC<WizardNavProps> = ({ steps, activeCallBack }) => {
  return (
    <TabContent className="dark-field" activeTab={steps}>
      <TabPane tabId={1}>
        <ChooseAccount activeCallBack={activeCallBack} />
      </TabPane>
      <TabPane tabId={2}>
        <BusinessSettingsForm activeCallBack={activeCallBack} />
      </TabPane>
      <TabPane tabId={3}>
        <ContactDetailsForm activeCallBack={activeCallBack} />
      </TabPane>
      <TabPane tabId={4}>
        <PayDetailsForm activeCallBack={activeCallBack} />
      </TabPane>
      <TabPane tabId={5}>
        <FinishForm path="gif/dashboard-8/successful.gif" />
      </TabPane>
    </TabContent>
  );
};

export default BusinessTabContent;

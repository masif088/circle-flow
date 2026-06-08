import { ImagePath } from "@/constants";
import { JustifyTabData } from "@/data/uiKits/Tabs";
import { TabContentProp } from "@/types/uiKits";
import Image from "next/image";
import React from "react";
import { TabContent, TabPane } from "reactstrap";

const JustifyTabContent: React.FC<TabContentProp> = ({ tabId }) => {
  return (
    <TabContent activeTab={tabId}>
      {JustifyTabData &&
        JustifyTabData.map((item, index) => (
          <TabPane tabId={item.id} key={index}>
            <div className="designer-details">
              {item.data &&
                item.data.map((item, index) => (
                  <div className="designer-profile" key={index}>
                    <div className="designer-wrap">
                      <Image
                        className="designer-img"
                        src={`${ImagePath}/${item.image}`}
                        alt="profile"
                        width={50}
                        height={100}
                        unoptimized
                      />
                      <div className="designer-content">
                        <h6>{item.head}</h6>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </TabPane>
        ))}
    </TabContent>
  );
};

export default JustifyTabContent;

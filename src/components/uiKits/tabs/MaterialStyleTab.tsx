import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, MaterialData, MaterialNavData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Star } from "react-feather";
import { CardBody, Col, Nav, NavItem, NavLink, TabContent, Table, TabPane } from "reactstrap";

const MaterialStyleTab = () => {
  const [basicTab, setBasicTab] = useState("1");
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.MaterialStyleTab} bodyClass="bottom-border-tab">
        <Nav tabs className="border-tab border-0 mb-0 nav-secondary">
          {MaterialNavData.map((item, index) => (
            <NavItem key={index}>
              <NavLink
                href={Href}
                className={`nav-border txt-secondary nav-secondary ${basicTab === `${index + 1}` ? "active" : ""}`}
                onClick={() => setBasicTab(`${index + 1}`)}
              >
                <i className={`icofont ${item.icon}`} />
                {item.title}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={basicTab}>
          {MaterialData.map((item) => (
            <TabPane tabId={item.id} key={item.id}>
              <CardBody className="px-0 pb-0 pt-3">
                <h6 className="fw-bold">{item.data.title}</h6>
                <Table responsive className="mb-0">
                  <thead>
                    <tr>
                      {item.data.headers.map((header, index) => (
                        <th key={index}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {item.data.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>
                            {typeof cell === "number"
                              ? [...Array(cell)].map((_, starIndex) => (
                                  <Star key={starIndex} color="#ffb829" fill="#ffb829" size={14} />
                                ))
                              : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </CardBody>
            </TabPane>
          ))}
        </TabContent>
      </CommonCardWrapper>
    </Col>
  );
};
export default MaterialStyleTab;

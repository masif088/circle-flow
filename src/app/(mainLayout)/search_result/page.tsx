"use client";
import SearchInput from "@/components/searchResult/SearchInput";
import SearchTabContent from "@/components/searchResult/searchTabContent/SearchTabContent";
import SearchTabs from "@/components/searchResult/SearchTabs";
import React, { useCallback, useState } from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";

const Page = () => {
  const [activeTab, setActiveTab] = useState(1);
  const callback = useCallback((tab: number) => setActiveTab(tab), []);

  return (
    <Container fluid className="search-page">
      <Row>
        <Col sm="12">
          <Card>
            <SearchInput />
            <CardBody>
              <SearchTabs callbackActive={callback} activeTabValue={1} />
              <SearchTabContent activeTab={activeTab} />
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;

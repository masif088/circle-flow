"use client";
import BasicCard from "@/components/bonusUi/draggableCard/BasicCard";
import DefaultCard from "@/components/bonusUi/draggableCard/DefaultCard";
import FlatCard from "@/components/bonusUi/draggableCard/FlatCard";
import InfoColorCards from "@/components/bonusUi/draggableCard/InfoColorCards";
import React, { useEffect, useRef } from "react";
import { Container } from "reactstrap";
import Sortable from "sortablejs";

const Page = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      Sortable.create(gridRef.current, {
        animation: 200,
        ghostClass: "dragging-card",
      });
    }
  }, []);

  return (
    <Container fluid>
      <div ref={gridRef} className="row">
        <BasicCard />
        <DefaultCard />
        <FlatCard />
        <InfoColorCards />
      </div>
    </Container>
  );
};

export default Page;

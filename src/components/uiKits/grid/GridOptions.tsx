import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, GridTableHeadData, TableRows } from "@/data/uiKits/Grid";
import { TableCell } from "@/types/uiKits";
import React, { ReactNode } from "react";
import { Col, Table } from "reactstrap";

const GridOptions = () => {
  const isColspanObject = (item: TableCell): item is { value: string | ReactNode; colspan?: number } => {
    return typeof item === "object" && !React.isValidElement(item) && "value" in item;
  };
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.GridOptions}>
        <div className="custom-scrollbar">
          <Table responsive bordered striped>
            <thead>
              <tr>
                <th></th>
                {GridTableHeadData &&
                  GridTableHeadData.map((item, index) => (
                    <th key={index} className="text-center">
                      <p>{item.text1} </p>
                      {item.class ? <small className={item.class}>{item.text2}</small> : <small>{item.text2}</small>}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody>
              {TableRows.map((row, index) => (
                <tr key={index}>
                  <th className="text-nowrap">{row.label}</th>
                  {row.values.map((item, idx) => {
                    if (typeof item === "string" || React.isValidElement(item)) {
                      return <td key={idx}>{item}</td>;
                    } else if (isColspanObject(item)) {
                      return (
                        <td key={idx} colSpan={item.colspan || 1}>
                          {item.value}
                        </td>
                      );
                    } else {
                      return null;
                    }
                  })}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default GridOptions;

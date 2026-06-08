import { CommonTableWrapperType } from "@/types/uiKits";
import React from "react";
import { Table } from "reactstrap";

const TableWrapper: React.FC<CommonTableWrapperType> = ({ headingTableHead, cardBodyData }) => {
  return (
    <Table responsive className="mb-0 typography-table">
      <thead>
        <tr>
          {headingTableHead &&
            headingTableHead.map((item, index) => (
              <th key={index} className={`${item.class ? item.class : ""}`}>
                {item.name}
              </th>
            ))}
        </tr>
      </thead>
      <tbody>
        {cardBodyData.map((item, i) => (
          <tr key={i}>
            <td>
              <code>{item.code}</code>
            </td>
            <td>{item.fontSize}</td>
            {item.heading && <td>{item.heading}</td>}
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default TableWrapper;

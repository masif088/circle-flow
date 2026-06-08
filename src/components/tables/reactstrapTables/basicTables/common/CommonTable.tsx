import { TableProps } from "@/types/tables";
import React from "react";
import { Table } from "reactstrap";

const CommonTable: React.FC<TableProps> = ({
  tableClass,
  strip,
  caption,
  size,
  hover,
  headClass,
  headRowClass,
  headData,
  children,
  footer = false,
}) => {
  return (
    <Table className={tableClass} striped={strip} hover={hover} size={size}>
      {caption && <caption>{caption}</caption>}
      <thead className={headClass}>
        <tr className={headRowClass}>
          {headData.map((head) => (
            <th key={head.id} scope="col">
              {head.head}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
      {footer && (
        <tfoot>
          <tr>
            <td colSpan={3}>Total Products</td>
            <td>04</td>
          </tr>
        </tfoot>
      )}
    </Table>
  );
};
export default CommonTable;

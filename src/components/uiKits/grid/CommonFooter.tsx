import { CommonFooterType } from "@/types/uiKits";
import { Table } from "reactstrap";

const CommonFooter = ({ codeText, dataText }: CommonFooterType) => {
  return (
    <div className="grid-footer">
      <Table responsive className="w-100">
        <tbody>
          <tr>
            <th> Class</th>
            <th>Value of the class</th>
          </tr>
          <tr>
            <td>
              <code>{codeText}</code>
            </td>
            <td>{dataText}</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
};

export default CommonFooter;

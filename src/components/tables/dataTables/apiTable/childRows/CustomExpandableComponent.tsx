import { ApiFullName, Office, Position, Salary } from "@/constants";
import { CustomExpandableComponentProp } from "@/types/tables";
import { Table } from "reactstrap";

const CustomExpandableComponent: React.FC<CustomExpandableComponentProp> = ({ data }) => {
  return (
    <Table cellPadding={5} cellSpacing={0} border={0} style={{ paddingLeft: 50 }}>
      <tbody>
        <tr>
          <td>ID:</td>
          <td>{data.id}</td>
        </tr>
        <tr>
          <td>{ApiFullName}:</td>
          <td>{data.name}</td>
        </tr>
        <tr>
          <td>{Position}:</td>
          <td>{data.position}</td>
        </tr>
        <tr>
          <td>{Office}:</td>
          <td>{data.office}</td>
        </tr>
        <tr>
          <td>{Salary}:</td>
          <td>{data.salary}</td>
        </tr>
      </tbody>
    </Table>
  );
};

export default CustomExpandableComponent;

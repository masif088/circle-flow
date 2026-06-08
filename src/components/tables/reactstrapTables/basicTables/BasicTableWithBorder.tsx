import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BasicTableWithBorderTitle, ImagePath } from "@/constants";
import {
  BasicTableBody,
  BasicTableHeader,
  BasicTableWithBorderSubtitle,
} from "@/data/tables/reactstrapTables/BasicTables";
import Image from "next/image";
import { Badge, Card, Col } from "reactstrap";
import CommonTable from "./common/CommonTable";

const BasicTableWithBorder = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={BasicTableWithBorderTitle} span={BasicTableWithBorderSubtitle} />
        <div className="table-responsive custom-scrollbar">
          <CommonTable headData={BasicTableHeader} headRowClass="border-bottom-primary">
            {BasicTableBody.map((data) => (
              <tr className={`border-bottom-${data.color}`} key={data.id}>
                <th scope="row">{data.id}</th>
                <td>
                  <Image
                    className="img-30 me-2"
                    src={`${ImagePath}/user/${data.image}`}
                    alt="users"
                    width={100}
                    height={30}
                    unoptimized
                  />
                  {data.firstName}
                </td>
                <td>{data.lastName}</td>
                <td>{data.userName}</td>
                <td>{data.designation}</td>
                <td>{data.company}</td>
                <td>
                  <Badge color={`light-${data.badgeColor}`} className={`text-${data.badgeColor}`}>
                    {data.language}
                  </Badge>
                </td>
                <td>{data.country}</td>
              </tr>
            ))}
          </CommonTable>
        </div>
      </Card>
    </Col>
  );
};
export default BasicTableWithBorder;

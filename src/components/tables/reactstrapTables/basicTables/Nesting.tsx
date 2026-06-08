import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { NestingTitle } from "@/constants";
import { NestingBody, NestingHead, NestingSubtitle } from "@/data/tables/reactstrapTables/BasicTables";
import { Badge, Card, Col, Row } from "reactstrap";
import CommonTable from "./common/CommonTable";

const NestingTable = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={NestingTitle} span={NestingSubtitle} />
        <Row className="card-block">
          <Col sm="12" lg="12" xl="12">
            <div className="table-responsive custom-scrollbar">
              <CommonTable headData={NestingHead}>
                {NestingBody.map((data) =>
                  !data.nesting ? (
                    <tr key={data.id}>
                      <td>{data.date}</td>
                      <td>{data.studentName}</td>
                      <td>
                        <Badge color={data.status?.class}>{data.status?.value}</Badge>
                      </td>
                      <td>{data.Notes}</td>
                    </tr>
                  ) : (
                    <tr key={data.id}>
                      <td colSpan={4}>
                        <CommonTable headData={data.NestingTableHead || []} tableClass="mb-0 table-bordered">
                          {data.NestingTableBody &&
                            data.NestingTableBody.map((subData) => (
                              <tr key={subData.id}>
                                <td>{subData.courseName}</td>
                                <td>{subData.instructor}</td>
                                <td>{subData.day}</td>
                                <td>{subData.time}</td>
                              </tr>
                            ))}
                        </CommonTable>
                      </td>
                    </tr>
                  )
                )}
              </CommonTable>
            </div>
          </Col>
        </Row>
      </Card>
    </Col>
  );
};
export default NestingTable;

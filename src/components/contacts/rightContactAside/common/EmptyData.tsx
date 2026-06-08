import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { EmptyDataProp } from "@/types/contact";
import { Card, CardBody } from "reactstrap";

export default function EmptyData({ title }: EmptyDataProp) {
  return (
    <Card className="mb-0">
      {title && <CommonCardHeader headClass="d-flex" title={title} span={[{ text: "0 Contacts" }]} />}
      <CardBody>
        <p className="text-center">{"No Contact Found"} </p>
      </CardBody>
    </Card>
  );
}

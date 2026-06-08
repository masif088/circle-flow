import { AnchorPlacements } from "@/data/animations/AosAnimation";
import { Card, CardBody, CardHeader } from "reactstrap";

const AnchorPlacement = () => {
  return (
    <Card>
      <CardHeader>
        <h5>Anchor placement:</h5>
      </CardHeader>
      <CardBody>
        <ol className="ps-4 line">
          {AnchorPlacements.map((placement, index) => (
            <li key={index}>{placement}</li>
          ))}
        </ol>
      </CardBody>
    </Card>
  );
};

export default AnchorPlacement;

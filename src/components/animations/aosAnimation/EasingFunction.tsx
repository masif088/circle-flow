import { EasingFunctions } from "@/data/animations/AosAnimation";
import { Card, CardBody, CardHeader } from "reactstrap";

const EasingFunction = () => {
  return (
    <Card>
      <CardHeader>
        <h5>Easing functions:</h5>
      </CardHeader>
      <CardBody>
        <ol className="ps-4 line">
          {EasingFunctions.map((easing, index) => (
            <li key={index}>{easing}</li>
          ))}
        </ol>
      </CardBody>
    </Card>
  );
};

export default EasingFunction;

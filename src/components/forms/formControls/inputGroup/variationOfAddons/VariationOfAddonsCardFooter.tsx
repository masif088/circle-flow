import { VariationOfAddonsCancel, VariationOfAddonsSubmit } from "@/constants";
import { Button, CardFooter } from "reactstrap";

export const VariationOfAddonsCardFooter = () => {
  return (
    <CardFooter>
      <Button color="primary" className="m-r-15">
        {VariationOfAddonsSubmit}
      </Button>
      <Button color="light" type="reset">
        {VariationOfAddonsCancel}
      </Button>
    </CardFooter>
  );
};

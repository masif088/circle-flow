import { Cancel, Submit } from "@/constants";
import { CommonCardFooterProp } from "@/types/forms";
import { Button, CardFooter } from "reactstrap";

const CommonCardFooter: React.FC<CommonCardFooterProp> = ({ footerClass, color1, btn2Class, btn1Class, color2 }) => {
  return (
    <CardFooter className={footerClass}>
      <Button color={color1} className={`m-r-15 ${btn1Class}`}>
        {Submit}
      </Button>
      <Button color={color2} className={btn2Class} type="reset">
        {Cancel}
      </Button>
    </CardFooter>
  );
};

export default CommonCardFooter;

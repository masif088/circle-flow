import { Row } from "reactstrap";
import TopOptions from "./TopOptions";
import BottomOptions from "./BottomOptions";

const Attachment = () => {
  return (
    <Row className="attach-files-wrapper">
      <TopOptions />
      <BottomOptions />
    </Row>
  );
};
export default Attachment;

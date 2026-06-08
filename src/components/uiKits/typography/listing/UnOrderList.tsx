import { UnOrderListTitle } from "@/constants";
import { Col } from "reactstrap";

const UnOrderList = () => {
  return (
    <Col md="6" xxl="3">
      <div className="card-wrapper border rounded-3 h-100">
        <h6 className="sub-title fw-bold">{UnOrderListTitle}</h6>
        <ul>
          <li>This is a list.</li>
          <li>It appears completely unstyled.</li>
          <li>Structurally, it&apos;s still a list.</li>
          <li>However, this style only applies to immediate child elements.</li>
          <li>
            Nested lists:
            <ul>
              <li>Are unaffected by this style</li>
              <li>Will still show a bullet</li>
              <li>And have appropriate left margin</li>
            </ul>
          </li>
          <li>This may still come in handy in some situations.</li>
        </ul>
      </div>
    </Col>
  );
};
export default UnOrderList;

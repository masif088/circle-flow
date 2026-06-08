import { Col } from "reactstrap";

const SearchNotFoundClass: React.FC = () => {
  return (
    <Col sm="12">
      <div className={`Typeahead-menu empty-menu is-open`}>
        <div className="EmptyMessage">Opps!! There are no result found.</div>
      </div>
    </Col>
  );
};

export default SearchNotFoundClass;

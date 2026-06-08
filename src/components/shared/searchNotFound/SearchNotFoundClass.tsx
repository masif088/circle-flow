import { ImagePath } from "@/constants";
import Image from "next/image";
import { Col } from "reactstrap";

const SearchNotFoundClass = ({ word }: { word: string }) => {
  return (
    <Col sm="12">
      <div>
        <div className="search-not-found text-center p-5">
          <Image
            className="img-100 mb-4"
            src={`${ImagePath}/sad.gif`}
            alt="sadImage"
            width={100}
            height={100}
            unoptimized
          />
          <p>{`Sorry, Not Found Any ${word}`}</p>
        </div>
      </div>
    </Col>
  );
};

export default SearchNotFoundClass;

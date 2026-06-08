import { FilterData, SellerData } from "@/data/ecommerce/Seller";
import { useState } from "react";
import { Search } from "react-feather";
import { Card, CardHeader, Col, Input, InputGroup, InputGroupText } from "reactstrap";
import AddSellerModal from "./AddSellerModal";
import CommonListCard from "./CommonListCard";

const SellerList = () => {
  const [filterWord, setFilterWord] = useState("all");

  console.log(filterWord);

  return (
    <>
      <Col xs="12">
        <Card>
          <CardHeader className="common-space">
            <div className="common-f-start">
              {FilterData.map((item, index) => (
                <span
                  key={index}
                  className={`${filterWord === item.dataFilter ? "active" : ""} seller-filter`}
                  onClick={() => setFilterWord(item.dataFilter)}
                >
                  {item.title}
                </span>
              ))}
            </div>
            <div className="right-vendor">
              <InputGroup className="common-searchbox">
                <InputGroupText>
                  <Search color="gray" />
                </InputGroupText>
                <Input type="text" placeholder="Search..." />
              </InputGroup>
              <AddSellerModal />
            </div>
          </CardHeader>
        </Card>
      </Col>
      <Col xs="12">
        <ul className="seller-cards">
          {SellerData.filter((item) => (filterWord === "all" ? true : item.dataFilter === filterWord)).map(
            (item, index) => (
              <CommonListCard key={index} item={item} />
            )
          )}
        </ul>
      </Col>
    </>
  );
};

export default SellerList;

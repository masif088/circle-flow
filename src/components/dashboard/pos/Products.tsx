import { ImagePath } from "@/constants";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart, decrementQuantity, incrementQuantity } from "@/redux/reducers/ProductDashSlice";
import React, { useState } from "react";
import { Search } from "react-feather";
import { Card, CardHeader, CardBody, Col, Row, Input, InputGroup, InputGroupText, Button } from "reactstrap";

const Products = () => {
  const dispatch = useAppDispatch();
  const { products } = useAppSelector((state) => state.productDashboard);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = products.filter((item) => item.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Col xl="12">
      <Card>
        <CardHeader className="card-no-border">
          <div className="main-product-wrapper">
            <div className="product-header">
              <h5>Products</h5>
              <p className="f-m-light mt-1 text-gray f-w-500">Browse & Discover thousands of products here!</p>
            </div>
            <div className="product-body">
              <InputGroup className="product-search">
                <InputGroupText>
                  <Search className="search-icon text-gray" />
                </InputGroupText>
                <Input
                  type="text"
                  placeholder="Search Product..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  list="datalistOptionssearch"
                />
                <datalist id="datalistOptionssearch">
                  <option value="Bluetooth Calling Smartwatch" />
                  <option value="Microsoft Surface Laptop" />
                  <option value="Gaming Over Ear Headphone" />
                  <option value="Apple iPhone 14 Plus" />
                </datalist>
              </InputGroup>
            </div>
          </div>
        </CardHeader>
        <CardBody className="main-our-product">
          <Row className="g-3">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <Col key={item.id} xxl="3" md="4" sm="6" className="box-col-4">
                  <div className="our-product-wrapper h-100 widget-hover">
                    <div className="our-product-img">
                      <Image src={`${ImagePath}/${item.image}`} alt={item.title} width={100} height={100} unoptimized />
                    </div>
                    <div className="our-product-content">
                      <h6 className="f-14 f-w-500 pt-2 pb-1">{item.title}</h6>
                      <div>
                        <h6 className="txt-primary">${item.price.toFixed(2)}</h6>
                        <div className="common-f-start">
                          <div className="add-quantity btn border text-gray f-w-500">
                            <i
                              className="fa fa-minus decrement-btn"
                              onClick={() => dispatch(decrementQuantity(item.id))}
                            ></i>
                            <input className="countdown-remove" type="text" value={item.quantity} readOnly />
                            <i
                              className="fa fa-plus increment-btn"
                              onClick={() => dispatch(incrementQuantity(item.id))}
                            ></i>
                          </div>
                          <Button
                            color="transparent"
                            className="border f-w-500"
                            onClick={() => dispatch(addToCart(item))}
                          >
                            <span className="text-gray">Add</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
              ))
            ) : (
              <Col>
                <p className="text-center text-gray">No products found</p>
              </Col>
            )}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Products;

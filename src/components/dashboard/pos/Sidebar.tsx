import { ImagePath } from "@/constants";
import { PaymentMethods } from "@/data/dashboard/Pos";
import Image from "next/image";
import React from "react";
import { Search } from "react-feather";
import { Card, CardHeader, CardBody, Button, InputGroup, InputGroupText, Input } from "reactstrap";
import Billings from "./Billings";
import { useAppSelector } from "@/redux/hooks";
import CreateModal from "./CreateModal";

const Sidebar = () => {
  const { cart } = useAppSelector((state) => state.productDashboard);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <Card className="customer-sticky">
      <CardHeader className="card-no-border pb-3">
        <div className="header-top border-bottom pb-3">
          <h5 className="m-0">Customer </h5>
          <div className="card-header-right-icon create-right-btn">
            <CreateModal />
          </div>
        </div>
      </CardHeader>
      <CardBody className="pt-0 order-details">
        <div className="search-items">
          <InputGroup className="common-search">
            <InputGroupText>
              <Search className="search-icon text-gray" />
            </InputGroupText>
            <Input type="text" placeholder="Search Customer..." />
          </InputGroup>
          <div className="common-flex">
            <Button color="primary" target="_blank">
              Add to Cart
            </Button>
            <Button color="light-secondary" className="button-light-secondary">
              Empty Cart
            </Button>
          </div>
        </div>
        <Billings />
        <div className="total-item">
          <div className="item-number">
            <span className="text-gray">Item</span>
            <span>{cart.length} (Items)</span>
          </div>
          <div className="item-number">
            <span className="text-gray">Product Discount</span>
            <span>$0.00</span>
          </div>
          <div className="item-number">
            <span className="text-gray">Coupon Discount</span>
            <span>$0.00</span>
          </div>
          <div className="item-number border-bottom">
            <span className="text-gray">Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="item-number pt-3 pb-0">
            <span className="f-w-500">Total</span>
            <h6 className="f-w-500">${total.toFixed(2)}</h6>
          </div>
        </div>
        <h5 className="m-0 p-t-40">Payment Method</h5>
        <div className="payment-methods">
          {PaymentMethods.map((method) => (
            <div key={method.id}>
              <div className="bg-payment widget-hover">
                <Image src={`${ImagePath}/${method.icon}`} alt={method.name} width={40} height={40} unoptimized />
              </div>
              <span className="f-w-500 text-gray">{method.name}</span>
            </div>
          ))}
        </div>
        <div className="place-order">
          <Button color="primary" className="btn-hover-effect w-100 f-w-500" type="button">
            Place Order
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default Sidebar;

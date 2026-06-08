import { ShoppingCartItemColumns } from "@/data/ecommerce/Cart";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { removeCartData } from "@/redux/reducers/CartSlice";
import { CartType } from "@/types/products";
import dynamic from "next/dynamic";
import { type IDataTableProps } from "react-data-table-component";
import { Card, CardBody, Col } from "reactstrap";
import EmptyCart from "./EmptyCart";
const DataTable = dynamic<IDataTableProps<CartType>>(() => import("react-data-table-component"), {
  ssr: false,
});

const ShoppingCart = () => {
  const dispatch = useAppDispatch();
  const { cart } = useAppSelector((state) => state.cartData);
  const removeFromCart = (item: CartType) => dispatch(removeCartData(item.id));

  const DataCustomStyles = {
    headCells: {
      style: {
        backgroundColor: "#F5F6F9",
        color: "#737388",
        fontWeight: "bold",
        fontSize: "14px",
      },
    },
    cells: {
      style: {
        height: "130px",
        fontSize: "14px",
        padding: "11px",
        color: "#757589",
      },
    },
  };

  return (
    <Col xl="9" className="box-col-8 xl-100">
      <Card>
        <CardBody className="shopping-cart-table">
          {cart && cart.length > 0 ? (
            <div className="recent-table table-responsive custom-scrollbar">
              <DataTable
                data={cart}
                columns={ShoppingCartItemColumns(removeFromCart, dispatch, cart)}
                customStyles={DataCustomStyles}
                selectableRows
                responsive={true}
                className="custom-scrollbar main-custom-table"
              />
            </div>
          ) : (
            <EmptyCart />
          )}
        </CardBody>
      </Card>
    </Col>
  );
};

export default ShoppingCart;

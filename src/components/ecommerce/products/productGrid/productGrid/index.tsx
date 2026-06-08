import { getVisibleProducts } from "@/components/ecommerce/CustomFunctions";
import SearchNotFoundClass from "@/components/shared/searchNotFound/SearchNotFoundClass";
import { ImagePath } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { ProductItemInterface } from "@/types/products";
import Image from "next/image";
import { useState } from "react";
import { Card, Row } from "reactstrap";
import { HoverButtons } from "./HoverButtons";
import { ProductDetails } from "./ProductDetails";
import ProductModal from "./ProductModal";

const ProductGrid = () => {
  const { productItem } = useAppSelector((state) => state.product);
  const { listView, colClass } = useAppSelector((state) => state.filterData);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [dataId, setDataId] = useState<undefined | number>();
  const { filter } = useAppSelector((state) => state.filterData);
  const products = getVisibleProducts(productItem, filter);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className={`product-wrapper-grid ${listView ? "list-view" : ""}`}>
      <Row className="gridRow">
        {products.length !== 0 ? (
          products.map((item: ProductItemInterface, index: number) => {
            return (
              <div id="gridId" className={`${colClass} ${listView ? "col-xl-12" : ""}`} key={index}>
                <Card>
                  <div className="product-box">
                    <div className="product-img ">
                      {item.status !== "none" && (
                        <div className={`ribbon-index ${item.ribbonClassName}`}>{item.status}</div>
                      )}
                      <Image
                        className="img-fluid common-img-size"
                        src={`${ImagePath}/ecommerce/${item.image}`}
                        alt="product"
                        width={100}
                        height={100}
                        unoptimized
                      />
                      <HoverButtons
                        setDataId={setDataId}
                        setOpenModal={setOpenModal}
                        item={item}
                        quantity={quantity}
                        setQuantity={setQuantity}
                      />
                    </div>
                    <ProductDetails item={item} />
                  </div>
                </Card>
              </div>
            );
          })
        ) : (
          <SearchNotFoundClass word="Product" />
        )}
        {openModal && (
          <ProductModal
            value={openModal}
            setOpenModal={setOpenModal}
            dataId={dataId}
            quantity={quantity}
            setQuantity={setQuantity}
          />
        )}
      </Row>
    </div>
  );
};
export default ProductGrid;

import { FilterProductData } from "@/data/ecommerce/Products";
import { useAppDispatch } from "@/redux/hooks";
import { setColView, setListView } from "@/redux/reducers/FilterSlice";

export const GridOptions = () => {
  const dispatch = useAppDispatch();
  const LayoutView = (colClass: string) => {
    dispatch(setListView(false));
    dispatch(setColView(colClass));
  };

  return (
    <div className="grid-options d-inline-block">
      <ul>
        {FilterProductData.map((data, index) => (
          <li key={index} onClick={() => LayoutView(data.colClass)}>
            <a className={`product-${data.id}-layout-view`}>
              {data.filterData.map((item, number) => (
                <span key={number} className={`line-grid line-grid-${item} bg-primary`}></span>
              ))}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

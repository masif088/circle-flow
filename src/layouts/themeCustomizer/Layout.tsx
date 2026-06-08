import { ImagePath } from "@/constants";
import { LayoutList } from "@/data/layout/ThemeCustomizer";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addSidebarTypes, setLayoutName } from "@/redux/reducers/layouts/themeCustomizerSlice";
import { LayoutItem } from "@/types/layout";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Layout = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentLayoutName = useAppSelector((state) => state.themeCustomizer.layoutName);

  const handleLayoutClick = (item: LayoutItem) => {
    dispatch(setLayoutName(item.name));
    dispatch(addSidebarTypes(item.class));
    const params = new URLSearchParams(searchParams);
    params.set("layout", item.name);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <>
      <h6>Layouts</h6>
      <ul className="layout-grid sidebar-type layout-types">
        {LayoutList.map((item, index) => (
          <li
            key={index}
            data-attr={item.attr}
            onClick={() => handleLayoutClick(item)}
            className={`${
              item.attr === "box-layout" ? "box-layout" : item.attr === "default-body" ? "only-body" : ""
            } ${currentLayoutName === item.name ? "active" : ""}`}
          >
            <div className="layout-img">
              <a>
                <Image
                  alt={item.title}
                  className="img-fluid common-img-size"
                  src={`${ImagePath}/landing/layout-images/${item.image}`}
                  width={100}
                  height={100}
                  unoptimized
                />
              </a>
              <h6>{item.title}</h6>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Layout;

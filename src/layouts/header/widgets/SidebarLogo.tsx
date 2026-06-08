import { DefaultRoute, ImagePath } from "@/constants";
import { setSidebarToggle } from "@/redux/reducers/layouts/layoutSlice";
import Image from "next/image";
import Link from "next/link";
import { AlignCenter } from "react-feather";
import { useDispatch } from "react-redux";
import { Col } from "reactstrap";

const SidebarLogo = () => {
  const dispatch = useDispatch();

  return (
    <Col xs="auto" className="header-logo-wrapper p-0">
      <div className="logo-wrapper">
        <Link href={DefaultRoute}>
          <Image
            className="img-fluid for-light"
            src={`${ImagePath}/logo/logo.png`}
            alt="logo"
            height={30}
            width={102}
            unoptimized
          />
          <Image
            className="img-fluid for-dark"
            src={`${ImagePath}/logo/logo_dark.png`}
            alt="logo_dark"
            height={30}
            width={102}
            unoptimized
          />
        </Link>
      </div>
      <div className="toggle-sidebar" onClick={() => dispatch(setSidebarToggle())}>
        <AlignCenter className="status_toggle middle sidebar-toggle" />
      </div>
    </Col>
  );
};

export default SidebarLogo;

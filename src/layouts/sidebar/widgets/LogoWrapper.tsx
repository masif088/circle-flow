import { DefaultRoute, ImagePath } from "@/constants";
import { useAppDispatch } from "@/redux/hooks";
import { setSidebarToggle } from "@/redux/reducers/layouts/layoutSlice";
import Image from "next/image";
import Link from "next/link";
import { Grid } from "react-feather";

const LogoWrapper = () => {
  const dispatch = useAppDispatch();

  return (
    <>
      <div className="logo-wrapper">
        <Link href={DefaultRoute}>
          <Image
            className="img-fluid for-light"
            src={`${ImagePath}/logo/logo.png`}
            alt="logo"
            width={121}
            height={100}
            unoptimized
          />
          <Image
            className="img-fluid for-dark"
            src={`${ImagePath}/logo/logo_dark.png`}
            alt="logo_dark"
            width={121}
            height={100}
            unoptimized
          />
        </Link>
        <div className="back-btn" onClick={() => dispatch(setSidebarToggle())}>
          <i className="fa fa-angle-left"></i>
        </div>
        <div className="toggle-sidebar" onClick={() => dispatch(setSidebarToggle())}>
          <Grid className="status_toggle middle sidebar-toggle" />
        </div>
      </div>
      <div className="logo-icon-wrapper">
        <Link href={DefaultRoute}>
          <Image
            className="img-fluid"
            src={`${ImagePath}/logo/logo-icon.png`}
            alt="logo-icon"
            width={35}
            height={35}
            unoptimized
          />
        </Link>
      </div>
    </>
  );
};

export default LogoWrapper;

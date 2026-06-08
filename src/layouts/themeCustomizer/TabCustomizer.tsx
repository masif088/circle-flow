import { NavCustomizerProps } from "@/types/layout";
import Layout from "./Layout";
import Setting from "./setting";

export const TabCustomizer: React.FC<NavCustomizerProps> = ({ toggle, selected }) => {
  return (
    <>
      <div className="customizer-header">
        <div className="theme-title">
          <div>
            <h4>Preview Settings</h4>
            <p className="mb-0">
              Try It Real Time
              <i className="fa fa-thumbs-up fa-fw"></i>
            </p>
          </div>
          <div className="flex-grow-1 text-end">
            <a className="icon-btn btn-outline-light" onClick={() => toggle("")}>
              <i className="fa fa-xmark fa-fw"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="customizer-body custom-scrollbar">{selected == "settings-type" ? <Setting /> : <Layout />}</div>
    </>
  );
};

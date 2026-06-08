import { ThemeModalProps } from "@/types/uiKits";

const CommonThemeModalTitle: React.FC<ThemeModalProps> = ({ heading, subHeading, text }) => {
  return (
    <>
      <ul className="dot-group pb-3 pt-0">
        <li />
        <li />
        <li />
      </ul>
      <div className="title-wrapper pb-3 modal-heading">
        <h4 className="theme-name mb-0">
          <span>{heading}</span> {subHeading}
        </h4>
        <p className="f-m-light">{text}</p>
      </div>
    </>
  );
};
export default CommonThemeModalTitle;

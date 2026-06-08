import { FileManagerPropType } from "@/types/fileManager";
import { useEffect } from "react";

const FilePath: React.FC<FileManagerPropType> = ({
  path,
  forwardPaths = [],
  backward,
  forward,
  goHome,
  isLoading,
  setIsLoading,
}) => {
  const canGoForward = forwardPaths.length > 0;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading) {
      timer = setTimeout(() => {
        setIsLoading?.(false);
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isLoading]);

  const triggerLoading = () => {
    setIsLoading?.(true);
  };
  return (
    <div className="top-folder-path">
      <div className="path-action-btns">
        <button disabled={!path || path === "Root/"} onClick={backward}>
          <i className="fa fa-arrow-left"></i>
        </button>
        <button disabled={!canGoForward} onClick={forward}>
          <i className="fa fa-arrow-right"></i>
        </button>
        <button onClick={goHome}>
          <i className="fa fa-home"></i>
        </button>
      </div>
      <div className="folder-path-write">
        <input className="folder-path-input" type="text" value={path} readOnly />
        <button className="block-btn-1" onClick={() => triggerLoading()}>
          <i className="fa fa-arrows-rotate"></i>
        </button>
      </div>
    </div>
  );
};

export default FilePath;

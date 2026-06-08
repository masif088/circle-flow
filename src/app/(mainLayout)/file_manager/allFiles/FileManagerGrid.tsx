import { FileManagerGridDataType, FileManagerPropType } from "@/types/fileManager";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import { OrbitProgress } from "react-loading-indicators";

const FileManagerGrid: React.FC<FileManagerPropType> = ({
  setHistory,
  selectedData,
  setSelectedData,
  isLoading,
  setIsEmpty,
  isEmpty,
  selectedIndex,
  setSelectedIndex,
}) => {
  const selectItem = (index: number) => {
    setSelectedIndex?.(index);
  };

  const openFolder = (data: FileManagerGridDataType) => {
    if (data.isDirectory) {
      setHistory?.((pre) => [...pre, data.name]);
      setSelectedIndex?.(undefined);
      setSelectedData?.(data.child || []);
      if (data.child) {
        setIsEmpty?.(false);
      } else {
        setIsEmpty?.(true);
      }
    }
  };

  const getFileIconMeta = (file: FileManagerGridDataType) => {
    const ext = file.name.split(".")[file.name.split(".").length - 1];
    return ext.toUpperCase();
  };

  return (
    <>
      <div className="file-manager-grid block-wrapper">
        {!isEmpty &&
          selectedData?.map((data, index) => (
            <div
              key={index}
              className={`${data.isDirectory ? "folder" : "file"} ${selectedIndex === index ? "item-selected" : ""} `}
              onDoubleClick={() => openFolder(data)}
              onClick={() => selectItem(index)}
            >
              <div className={`${data.isDirectory ? "folder-icon-container" : "doc-icon-container"} `}>
                <div className={`${data.isDirectory ? "folder-icon" : "doc-icon"} `}>
                  {!data.isDirectory && <p>{getFileIconMeta(data)}</p>}
                </div>
              </div>
              <div className="common-space">
                <p className={`${data.isDirectory ? "folder-name" : "doc-name"} `}>{data.name}</p>
              </div>
            </div>
          ))}
        {isLoading && (
          <div className={`loader-overlay-bg loader-overlay`}>
            <OrbitProgress color={`#a3a4a3`} size="small" />
          </div>
        )}
      </div>
      {isEmpty && (
        <div className="folderEmpty d-block">
          <SvgIcon iconId="folder-empty" />
          <h5>This folder is currently empty!</h5>
        </div>
      )}
    </>
  );
};

export default FileManagerGrid;

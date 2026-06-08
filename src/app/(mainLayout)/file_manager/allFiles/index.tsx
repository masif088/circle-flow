import { FileManagerGridData } from "@/data/FileManager";
import { useCallback, useEffect, useState } from "react";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import AddFiles from "./AddFiles";
import AddFolder from "./AddFolder";
import Delete from "./Delete";
import FileManagerGrid from "./FileManagerGrid";
import FilePath from "./FilePath";
import Rename from "./Rename";

const AllFiles = () => {
  const [fileTree, setFileTree] = useState(FileManagerGridData);
  const [history, setHistory] = useState(["Root"]);
  const [forwardPaths, setForwardPaths] = useState<string[][]>([]);
  const [selectedData, setSelectedData] = useState(FileManagerGridData);
  const [isLoading, setIsLoading] = useState(false);
  const [isEmpty, setIsEmpty] = useState<boolean>();
  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(undefined);

  const backward = useCallback(() => {
    setForwardPaths((prevForward) => [history, ...prevForward]);
    setHistory((prev) => {
      if (prev.length <= 1) return prev;
      return prev.slice(0, -1);
    });
    setIsEmpty(false);
  }, [history]);

  const forward = useCallback(() => {
    if (forwardPaths.length === 0) return;
    const [nextSnapshot, ...rest] = forwardPaths;
    setForwardPaths(rest);
    setHistory(nextSnapshot);
    let currentData = fileTree;
    for (const part of nextSnapshot.slice(1)) {
      const found = currentData.find((item) => item.isDirectory && item.name === part);
      if (found?.child) {
        currentData = found.child;
      } else {
        currentData = [];
        break;
      }
    }
    setSelectedData(currentData);
    setIsEmpty(currentData.length === 0);
  }, [forwardPaths, fileTree]);

  const goHome = useCallback(() => {
    setHistory(["Root"]);
    setForwardPaths([]);
  }, []);

  const navigateToPath = useCallback(
    (pathParts: string[]) => {
      let currentData = fileTree;
      for (const part of pathParts.slice(1)) {
        const found = currentData.find((item) => item.isDirectory && item.name === part);
        if (found?.child) {
          currentData = found.child;
        } else {
          currentData = fileTree;
          break;
        }
      }
      setSelectedData((prev) => (prev === currentData ? prev : currentData));
    },
    [fileTree]
  );

  useEffect(() => {
    navigateToPath(history);
  }, [history, navigateToPath]);

  return (
    <Col xl="9" md="12" className="box-col-12 xl-66">
      <Card>
        <CardHeader>
          <h5>All Files</h5>
          <p className="mb-0 f-light">Recently opened files</p>
        </CardHeader>
        <CardBody>
          <div className="common-file-manager">
            <div className="filemanger">
              <div className="top-menu">
                <AddFiles
                  setSelectedData={setSelectedData}
                  setFileTree={setFileTree}
                  history={history}
                  setIsEmpty={setIsEmpty}
                />
                <AddFolder
                  setSelectedData={setSelectedData}
                  setFileTree={setFileTree}
                  history={history}
                  setIsEmpty={setIsEmpty}
                />
                <Rename
                  selectedIndex={selectedIndex}
                  selectedData={selectedData}
                  setSelectedData={setSelectedData}
                  setFileTree={setFileTree}
                  history={history}
                />
                <Delete
                  selectedIndex={selectedIndex}
                  setSelectedIndex={setSelectedIndex}
                  selectedData={selectedData}
                  setSelectedData={setSelectedData}
                  setFileTree={setFileTree}
                  history={history}
                />
              </div>
              <FilePath
                path={history.join("/") + "/"}
                forwardPaths={forwardPaths}
                backward={backward}
                forward={forward}
                goHome={goHome}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
              <FileManagerGrid
                isEmpty={isEmpty}
                setIsEmpty={setIsEmpty}
                isLoading={isLoading}
                setHistory={(updater) => {
                  setHistory((prev) => {
                    const updated = typeof updater === "function" ? updater(prev) : updater;
                    setForwardPaths([]);
                    return updated;
                  });
                }}
                selectedData={selectedData}
                setSelectedData={setSelectedData}
                selectedIndex={selectedIndex}
                setSelectedIndex={setSelectedIndex}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AllFiles;

import { FileManagerPropType, FileNode } from "@/types/fileManager";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { Button, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";

const AddFiles: React.FC<FileManagerPropType> = ({ setSelectedData, setFileTree, history = [], setIsEmpty }) => {
  const [modal, setModal] = useState(false);
  const [filename, setFilename] = useState("");

  const toggle = () => setModal(!modal);

  const handleSave = () => {
    setFileTree?.((prevTree) => {
      const updateTree = (nodes: FileNode[], path: string[]): FileNode[] => {
        if (path.length <= 1) {
          return [...nodes, { isDirectory: false, name: filename }];
        }
        return nodes.map((node) =>
          node.isDirectory && node.name === path[1]
            ? { ...node, child: updateTree(node.child || [], path.slice(1)) }
            : node
        );
      };
      setIsEmpty?.(false);
      return updateTree(prevTree, history);
    });

    toast.success(`Saved new file: ${filename}`);

    setSelectedData?.((prev) => [...prev, { isDirectory: false, name: filename }]);
    setFilename("");
    toggle();
  };

  return (
    <>
      <button onClick={toggle}>
        <i className="fa fa-file"></i>Add Files
      </button>
      <Modal isOpen={modal} toggle={toggle} centered>
        <ModalHeader toggle={toggle}>New File</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="filename">Filename</Label>
            <Input
              id="filename"
              type="text"
              placeholder="Enter file name"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
            />
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={handleSave} disabled={!filename.trim()}>
            Save
          </Button>
          <Button color="secondary" onClick={toggle}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default AddFiles;

import { FileManagerPropType, FileNode } from "@/types/fileManager";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { Button, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";

const AddFolder: React.FC<FileManagerPropType> = ({ setSelectedData, setFileTree, history = [], setIsEmpty }) => {
  const [modal, setModal] = useState(false);
  const [foldername, setFoldername] = useState("");

  const toggle = () => setModal(!modal);

  const handleSave = () => {
    setFileTree?.((prevTree) => {
      const updateTree = (nodes: FileNode[], path: string[]): FileNode[] => {
        if (path.length <= 1) {
          return [...nodes, { isDirectory: true, name: foldername }];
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

    toast.success(`Saved new folder: ${foldername}`);

    setSelectedData?.((prev) => [...prev, { isDirectory: true, name: foldername }]);
    setFoldername("");
    toggle();
  };

  return (
    <>
      <button onClick={toggle}>
        <i className="fa fa-folder-open"></i>Add Folder
      </button>
      <Modal isOpen={modal} toggle={toggle} centered>
        <ModalHeader toggle={toggle}>New Folder</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="foldername">Foldername</Label>
            <Input
              id="foldername"
              type="text"
              placeholder="Enter folder name"
              value={foldername}
              onChange={(e) => setFoldername(e.target.value)}
            />
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={handleSave} disabled={!foldername.trim()}>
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

export default AddFolder;

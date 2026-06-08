import { FileManagerPropType, FileNode } from "@/types/fileManager";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { Button, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";

const Rename: React.FC<FileManagerPropType> = ({
  selectedIndex = null,
  selectedData,
  setSelectedData,
  setFileTree,
  history = [],
}) => {
  const [modal, setModal] = useState(false);
  const [newName, setNewName] = useState("");
  const toggle = () => setModal(!modal);

  const updateTree = (nodes: FileNode[], path: string[], targetName: string, newName: string): FileNode[] => {
    if (path.length <= 1) {
      return nodes.map((node) => (node.name === targetName ? { ...node, name: newName } : node));
    }
    return nodes.map((node) =>
      node.isDirectory && node.name === path[1]
        ? { ...node, child: updateTree(node.child || [], path.slice(1), targetName, newName) }
        : node
    );
  };

  const handleSave = () => {
    if (selectedIndex === null || !selectedData?.[selectedIndex]) return;
    const targetName = selectedData[selectedIndex].name;
    const updated = [...selectedData];
    updated[selectedIndex] = {
      ...updated[selectedIndex],
      name: newName,
    };
    toast.success(`Rename file/folder name with : ${newName}`);
    setSelectedData?.(updated);
    setFileTree?.((prevTree) => updateTree(prevTree, history, targetName, newName));
    toggle();
  };

  return (
    <>
      <button
        onClick={() => {
          if (selectedIndex !== null) {
            setNewName(selectedData?.[selectedIndex]?.name || "");
            toggle();
          } else {
            alert("Please select a file/folder to rename.");
          }
        }}
      >
        <i className="fa fa-pen-to-square"></i>Rename
      </button>

      <Modal isOpen={modal} toggle={toggle} centered>
        <ModalHeader toggle={toggle}>Rename</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="filename">New Name</Label>
            <Input
              id="filename"
              type="text"
              placeholder="Enter New Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={handleSave} disabled={!newName.trim()}>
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

export default Rename;

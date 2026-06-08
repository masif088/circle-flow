import { FileManagerPropType, FileNode } from "@/types/fileManager";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";

const Delete: React.FC<FileManagerPropType> = ({
  selectedIndex = undefined,
  selectedData,
  setSelectedData,
  setFileTree,
  history = [],
  setIsEmpty,
  setSelectedIndex,
}) => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);

  const handleDelete = () => {
    if (selectedIndex === undefined || !selectedData?.[selectedIndex]) {
      toggle();
      return;
    }
    const targetName = selectedData[selectedIndex].name;
    setFileTree?.((prevTree) => {
      const deleteFromTree = (nodes: FileNode[], path: string[]): FileNode[] => {
        if (path.length <= 1) {
          return nodes.filter((node) => node.name !== targetName);
        }
        return nodes.map((node) =>
          node.isDirectory && node.name === path[1]
            ? { ...node, child: deleteFromTree(node.child || [], path.slice(1)) }
            : node
        );
      };
      return deleteFromTree(prevTree, history);
    });
    toast.success(`SuccessFul deleted item`);
    setSelectedIndex?.(undefined);
    const updatedSelectedData = selectedData.filter((_, idx) => idx !== selectedIndex);
    setSelectedData?.(updatedSelectedData);
    setIsEmpty?.(updatedSelectedData.length === 0);
    toggle();
  };

  return (
    <>
      <button
        onClick={() => {
          if (selectedIndex === undefined) {
            alert("Please select a file/folder to delete.");
          } else {
            toggle();
          }
        }}
      >
        <i className="fa fa-trash"></i>Delete
      </button>

      <Modal isOpen={modal} toggle={toggle} centered>
        <ModalHeader toggle={toggle}>Delete</ModalHeader>
        <ModalBody>
          <h5>Are you sure you want to delete this file/folder?</h5>
        </ModalBody>
        <ModalFooter>
          <Button color="danger" onClick={handleDelete}>
            Delete
          </Button>
          <Button color="secondary" onClick={toggle}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default Delete;

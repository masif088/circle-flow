"use client";
import { RolesPermissionProps } from "@/types/users";
import React, { useState } from "react";
import { Button, Col, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap";

const PermissionRoles = ["Users", "Products", "FAQs", "Category", "Orders", "Projects", "Seller", "To-Do", "Blog"];

type PermissionKeys = "all" | "reader" | "creator" | "delete";

const AddRolesPermission: React.FC<RolesPermissionProps> = ({ isOpen, toggle }) => {
  const [permissions, setPermissions] = useState(
    PermissionRoles.reduce(
      (acc, group) => ({
        ...acc,
        [group]: { all: false, reader: false, creator: false, delete: false },
      }),
      {} as Record<string, Record<PermissionKeys, boolean>>
    )
  );

  const handleAllChange = (group: string) => {
    const newValue = !permissions[group].all;
    setPermissions((prev) => ({
      ...prev,
      [group]: {
        all: newValue,
        reader: newValue,
        creator: newValue,
        delete: newValue,
      },
    }));
  };

  const handleSingleChange = (group: string, key: Exclude<PermissionKeys, "all">) => {
    const newPermissions = {
      ...permissions[group],
      [key]: !permissions[group][key],
    };

    const allChecked = newPermissions.reader && newPermissions.creator && newPermissions.delete;
    newPermissions.all = allChecked;

    setPermissions((prev) => ({
      ...prev,
      [group]: newPermissions,
    }));
  };

  const handleSave = () => {
    toggle();
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered size="xl">
      <ModalHeader toggle={toggle}>Create Role</ModalHeader>
      <ModalBody className="custom-input">
        <Row>
          <Col>
            <Row className="mb-lg-3 mb-4 g-lg-3 g-2">
              <Col md="2">
                <Label className="mb-0" for="roleName">
                  Name <span className="text-danger">*</span>
                </Label>
              </Col>
              <Col md="10">
                <Input id="roleName" type="text" placeholder="Enter name" required />
              </Col>
            </Row>
            <Row className="g-lg-3 g-2">
              <Col md="12">
                <Label className="mb-2">
                  Permissions <span className="text-danger">*</span>
                </Label>
              </Col>
              <Col xs="12">
                <Row className="permission-form g-2">
                  {PermissionRoles.map((group) => (
                    <Col xs="12" key={group}>
                      <ul>
                        <li>
                          <strong>{group}</strong>
                        </li>
                        <li>
                          <FormGroup check>
                            <Input
                              type="checkbox"
                              id={`${group}-all`}
                              checked={permissions[group].all}
                              onChange={() => handleAllChange(group)}
                            />
                            <Label check for={`${group}-all`}>
                              All
                            </Label>
                          </FormGroup>
                        </li>
                        <li>
                          <FormGroup check>
                            <Input
                              type="checkbox"
                              id={`${group}-reader`}
                              checked={permissions[group].reader}
                              onChange={() => handleSingleChange(group, "reader")}
                            />
                            <Label check for={`${group}-reader`}>
                              Reader
                            </Label>
                          </FormGroup>
                        </li>
                        <li>
                          <FormGroup check>
                            <Input
                              type="checkbox"
                              id={`${group}-creator`}
                              checked={permissions[group].creator}
                              onChange={() => handleSingleChange(group, "creator")}
                            />
                            <Label check for={`${group}-creator`}>
                              Creator
                            </Label>
                          </FormGroup>
                        </li>
                        <li>
                          <FormGroup check>
                            <Input
                              type="checkbox"
                              id={`${group}-delete`}
                              checked={permissions[group].delete}
                              onChange={() => handleSingleChange(group, "delete")}
                            />
                            <Label check for={`${group}-delete`}>
                              Delete
                            </Label>
                          </FormGroup>
                        </li>
                      </ul>
                    </Col>
                  ))}
                </Row>
              </Col>
            </Row>
          </Col>
        </Row>
      </ModalBody>
      <ModalFooter>
        <Button color="primary" onClick={handleSave}>
          Save
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default AddRolesPermission;

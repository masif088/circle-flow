"use client";
import DefaultDropzone from "@/components/bonusUi/dropzone/DefaultDropzone";
import ImagePreview from "@/components/bonusUi/dropzone/ImagePreview";
import ImagesDropzoneEffects from "@/components/bonusUi/dropzone/ImagesDropzoneEffects";
import MultiFileUpload from "@/components/bonusUi/dropzone/MultiFileUpload";
import SingleFileupload from "@/components/bonusUi/dropzone/SingleFileUpload";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultDropzone />
        <ImagePreview />
        <SingleFileupload />
        <MultiFileUpload />
        <ImagesDropzoneEffects />
      </Row>
    </Container>
  );
};

export default page;

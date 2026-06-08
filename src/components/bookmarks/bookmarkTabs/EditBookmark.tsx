import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Modal, ModalBody, ModalHeader, Button, Col, Form, FormGroup, Label, Row } from "reactstrap";
import { EditBookmark, Cancel, Collection, Description, Group, MyBookmarks, Save, Title, WebUrl } from "@/constants";
import { AddNewBookMarkInterFace } from "@/types/bookmarks";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setEditModal, setEditRow, updateBookMark } from "@/redux/reducers/BookmarkSlice";

const EditBookmarkModal = () => {
  const { editRow, editModal } = useAppSelector((state) => state.bookmark);
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<AddNewBookMarkInterFace>();

  useEffect(() => {
    if (editRow) {
      setValue("url", editRow.website_url || "");
      setValue("title", editRow.title || "");
      setValue("desc", editRow.desc || "");
      setValue("image", editRow.image || "");
      setValue("collection", editRow.collection || "");
      setValue("fillStar", editRow.fillStar ? true : false);
    }
  }, [editRow, setValue]);

  const editToggle = () => {
    dispatch(setEditModal());
    dispatch(setEditRow({}));
  };

  const UpdateNewBookmark = (id: number | undefined, data: AddNewBookMarkInterFace) => {
    dispatch(updateBookMark({ id: id, data: data }));
  };

  const updateBookMarkData: SubmitHandler<AddNewBookMarkInterFace> = (data) => {
    dispatch(setEditModal());
    UpdateNewBookmark(editRow?.id, data);
  };

  return (
    <Modal isOpen={editModal} toggle={editToggle} size="lg">
      <ModalHeader toggle={editToggle}>{EditBookmark}</ModalHeader>
      <ModalBody>
        <Form className="form-bookmark needs-validation" onSubmit={handleSubmit(updateBookMarkData)}>
          <Row className="g-2">
            <Col md="12">
              <FormGroup>
                <Label check>{WebUrl}</Label>
                <input className="form-control" type="text" {...register("url", { required: true })} />
                {errors.url && <span className="text-danger">Url is required</span>}
              </FormGroup>
            </Col>
            <Col md="12" className="mt-0">
              <FormGroup>
                <Label check>{Title}</Label>
                <input className="form-control" type="text" {...register("title", { required: true })} />
                {errors.title && <span className="text-danger">Title is required</span>}
              </FormGroup>
            </Col>
            <Col md="12" className="mt-0">
              <FormGroup>
                <Label check>{Description}</Label>
                <input className="form-control" type="textarea" {...register("desc", { required: true })} />
                {errors.desc && <span className="text-danger">Description is required</span>}
              </FormGroup>
            </Col>
            <Col md="6" className="mt-0">
              <FormGroup>
                <Label check>{Group}</Label>
                <select className="form-control" name="group">
                  <option value="bookmark">{MyBookmarks}</option>
                </select>
              </FormGroup>
            </Col>
            <Col md="6" className="mt-0">
              <FormGroup>
                <Label check>{Collection}</Label>
                <select className="form-control" {...register("collection", { required: true })}>
                  <option value="General">General</option>
                  <option value="Fs">Fs</option>
                </select>
              </FormGroup>
            </Col>
          </Row>
          <Button color="primary" type="submit" className="me-1">
            {Save}
          </Button>
          <Button color="secondary" onClick={editToggle}>
            {Cancel}
          </Button>
        </Form>
      </ModalBody>
    </Modal>
  );
};
export default EditBookmarkModal;

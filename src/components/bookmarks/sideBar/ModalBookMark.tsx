import { AddBookmark, Cancel, Collection, Description, Group, Save, Title, WebUrl } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addNewBookmark, setAddModal, setBookmarkValidation } from "@/redux/reducers/BookmarkSlice";
import { AddNewBookMarkInterFace } from "@/types/bookmarks";
import { SubmitHandler, useForm } from "react-hook-form";
import { Button, Col, Form, FormGroup, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap";

const BookmarkModal = () => {
  const { addModal, bookmarkValidation } = useAppSelector((state) => state.bookmark);
  const dispatch = useAppDispatch();
  const addToggle = () => dispatch(setAddModal());
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddNewBookMarkInterFace>();

  const onSubmit: SubmitHandler<AddNewBookMarkInterFace> = (data) => {
    dispatch(addNewBookmark(data));
    dispatch(setBookmarkValidation(false));
    dispatch(setAddModal());
    reset();
  };

  return (
    <Modal isOpen={addModal} toggle={addToggle} size="lg" className="modal-bookmark">
      <ModalHeader toggle={addToggle}>{AddBookmark}</ModalHeader>
      <ModalBody className="custom-input">
        <Form className="form-bookmark needs-validation" onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col md="12">
              <FormGroup>
                <Label check>{WebUrl}</Label>
                <input
                  placeholder="Enter web url"
                  className={`form-control ${bookmarkValidation && `${errors.url ? "is-invalid" : "is-valid"}`}`}
                  type="text"
                  {...register("url", { required: true })}
                  autoComplete="off"
                />
              </FormGroup>
            </Col>
            <Col md="12">
              <FormGroup>
                <Label check>{Title}</Label>
                <input
                  placeholder="Enter title"
                  className={`form-control ${bookmarkValidation && `${errors.title ? "is-invalid" : "is-valid"}`}`}
                  type="text"
                  {...register("title", { required: true })}
                  autoComplete="off"
                />
              </FormGroup>
            </Col>
            <Col md="12">
              <FormGroup>
                <Label check>{Description}</Label>
                <input
                  placeholder="Enter description"
                  className={`form-control ${bookmarkValidation && `${errors.desc ? "is-invalid" : "is-valid"}`}`}
                  type="textarea"
                  {...register("desc", { required: true })}
                  autoComplete="off"
                />
              </FormGroup>
            </Col>
            <Col md="6">
              <FormGroup>
                <Label check>{Group}</Label>
                <select name="group" className="form-control js-example-basic-single">
                  <option value="My Bookmark">My Bookmarks</option>
                </select>
              </FormGroup>
            </Col>
            <Col md="6">
              <FormGroup>
                <Label check>{Collection}</Label>
                <select
                  className={`form-control js-example-disabled-results ${
                    bookmarkValidation && `${errors.collection ? "is-invalid" : "is-valid"}`
                  }`}
                  {...register("collection", { required: true })}
                >
                  <option value="General">General</option>
                  <option value="Fs">Fs</option>
                </select>
              </FormGroup>
            </Col>
          </Row>
          <Button color="primary" className="me-1" type="submit" onClick={() => dispatch(setBookmarkValidation(true))}>
            {Save}
          </Button>
          <Button color="secondary" onClick={addToggle}>
            {Cancel}
          </Button>
        </Form>
      </ModalBody>
    </Modal>
  );
};
export default BookmarkModal;

import { useAppDispatch } from "@/redux/hooks";
import { addNewEvent } from "@/redux/reducers/CalendarSlice";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { Button, Col, Form, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";

export interface CreateEventModalType {
  eventName: string;
  subject: string;
}

const CreateEventModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isSubmitted },
  } = useForm<CreateEventModalType>();

  const onSubmitForm: SubmitHandler<CreateEventModalType> = (data) => {
    dispatch(addNewEvent({ title: data.eventName }));
    toggle();
  };

  return (
    <>
      <Button color="primary" className="w-100 mb-4" onClick={toggle}>
        <i className="fa fa-plus me-2"></i>Create Event
      </Button>

      <Modal isOpen={modal} toggle={toggle} size="lg" centered>
        <ModalHeader toggle={toggle}>Create Events</ModalHeader>
        <ModalBody className="custom-input">
          <Form className="row g-3" onSubmit={handleSubmit(onSubmitForm)}>
            <Col md="12">
              <FormGroup>
                <Label for="eventName">Event Name</Label>
                <input placeholder="Enter event name" id="eventName" className={`form-control ${errors.eventName ? "is-invalid" : touchedFields.eventName || isSubmitted ? "is-valid" : ""}`} type="text" {...register("eventName", { required: "Event name is required" })} />
                {errors.eventName && <div className="invalid-feedback">{errors.eventName.message}</div>}
              </FormGroup>
            </Col>

            <Col md="12">
              <FormGroup>
                <Label for="eventDetails">Event Details</Label>
                <Input id="eventDetails" name="eventDetails" type="textarea" rows="3" placeholder="Enter your event details" />
              </FormGroup>
            </Col>

            <Col md="12">
              <FormGroup>
                <Label for="datetime-localEvent">Event Date</Label>
                <Input id="datetime-localEvent" name="eventDate" type="date" />
              </FormGroup>
            </Col>

            <Col sm="6">
              <FormGroup>
                <Label for="time-picker1">Start Time</Label>
                <Input id="time-picker1" name="startTime" type="time" />
              </FormGroup>
            </Col>

            <Col sm="6">
              <FormGroup>
                <Label for="time-picker2">End Time</Label>
                <Input id="time-picker2" name="endTime" type="time" />
              </FormGroup>
            </Col>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggle}>
            Cancel
          </Button>
          <Button color="primary" type="submit">
            Create Event
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default CreateEventModal;

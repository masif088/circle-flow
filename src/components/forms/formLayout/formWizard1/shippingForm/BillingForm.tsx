import {
  Address,
  ContactNumber,
  Country,
  Email,
  FullName,
  OtherNotes,
  PostalCode,
  ProceedToNext,
  State,
} from "@/constants";
import { CountryData } from "@/data/forms/FormLayout";
import { ActiveCallbackProp, BillingFormData } from "@/types/forms";
import { ChangeEvent, Fragment } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Button, Col, Form, Input, Label, Row } from "reactstrap";

const BillingForm: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<BillingFormData>({});

  const formData = watch();

  const handleNextButton = handleSubmit(
    () => {
      if (
        formData.fullname !== "" &&
        formData.contact !== "" &&
        formData.email !== "" &&
        formData.address !== "" &&
        formData.country !== "" &&
        formData.state !== "" &&
        formData.zip !== "" &&
        formData.otherNotes !== ""
      )
        activeCallBack(2);
    },
    () => {
      toast.error("Please fill out all the fields before moving on to the next step");
    }
  );

  const updateFormData = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name;
    let value: string | boolean = "";
    if (name === "agreeTerms") {
      value = event.target.checked;
    } else {
      value = event.target.value ?? "";
    }
    setValue(name as keyof BillingFormData, value, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <Fragment>
      <Form onSubmit={(event) => event.preventDefault} className="needs-validation " noValidate>
        <Row className="g-3">
          <Col sm="6">
            <Label>
              {FullName}
              <span className="txt-danger">*</span>
            </Label>
            <Input
              {...register("fullname", { required: "Full name is required" })}
              value={formData.fullname ?? ""}
              onChange={updateFormData}
              type="text"
              placeholder="Enter full name"
            />
            {errors.fullname && <span className="text-danger">{errors.fullname.message}</span>}
          </Col>
          <Col sm="6">
            <Label>{ContactNumber}</Label>
            <Input
              {...register("contact", { required: "Contact number is required" })}
              value={formData.contact ?? ""}
              onChange={updateFormData}
              type="number"
              placeholder="Enter number"
            />
            {errors.contact && <span className="text-danger">{errors.contact.message}</span>}
          </Col>
          <Col sm="12">
            <Label>
              {Email}
              <span className="txt-danger">*</span>
            </Label>
            <Input
              {...register("email", { required: "Email is required" })}
              value={formData.email ?? ""}
              onChange={updateFormData}
              type="email"
              placeholder="cuba@example.com"
            />
            {errors.email && <span className="text-danger">{errors.email.message}</span>}
          </Col>
          <Col xs="12">
            <Label>{Address} </Label>
            <Input
              {...register("address", { required: "Address is required" })}
              value={formData.address ?? ""}
              onChange={updateFormData}
              type="textarea"
              rows={3}
            />
            {errors.address && <span className="text-danger">{errors.address.message}</span>}
          </Col>
          <Col xs="12">
            <Label htmlFor="exampleFormControlTextarea-01">{OtherNotes}</Label>
            <Input
              {...register("otherNotes", { required: "Other notes is required" })}
              value={formData.otherNotes ?? ""}
              onChange={updateFormData}
              type="textarea"
              rows={3}
              placeholder="Enter your queries..."
            />
            {errors.otherNotes && <span className="text-danger">{errors.otherNotes.message}</span>}
          </Col>
          <Col sm="4">
            <Label>{Country}</Label>
            <Input
              {...register("country", { required: "Country is required" })}
              type="select"
              value={formData.country ?? ""}
              onChange={updateFormData}
            >
              {CountryData.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </Input>
            {errors.country && <span className="text-danger">{errors.country.message}</span>}
          </Col>
          <Col sm="4">
            <Label>{State}</Label>
            <Input
              {...register("state", { required: "State is required" })}
              value={formData.state ?? ""}
              onChange={updateFormData}
              type="text"
              placeholder="Enter state"
            />
            {errors.state && <span className="text-danger">{errors.state.message}</span>}
          </Col>
          <Col sm="4">
            <Label>{PostalCode}</Label>
            <Input
              {...register("zip", { required: "Postal Code is required" })}
              value={formData.zip ?? ""}
              onChange={updateFormData}
              type="text"
              placeholder="Enter Postal Code"
            />
            {errors.zip && <span className="text-danger">{errors.zip.message}</span>}
          </Col>
          <Col xs="12" className="text-end">
            <Button onClick={handleNextButton} color="primary">
              {ProceedToNext}
              <i className="fa fa-truck proceed-next pe-2" />
            </Button>
          </Col>
        </Row>
      </Form>
    </Fragment>
  );
};
export default BillingForm;

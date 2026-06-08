import { validationSchema } from "@/schema";
import { Form, Formik } from "formik";
import { Button, Col, FormFeedback, FormGroup, Input, Label, ModalBody, Row } from "reactstrap";

const ThemeModalForm = () => {
  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    terms: false,
  };

  return (
    <ModalBody>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={() => {}}>
        {({ errors, touched, handleBlur, handleChange, values }) => (
          <Form className="needs-validation" noValidate>
            <Row className="g-3">
              <Col md="6">
                <Label htmlFor="validationCustom01">First Name</Label>
                <Input
                  id="validationCustom01"
                  name="firstName"
                  type="text"
                  placeholder="Enter your first-name"
                  value={values.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={touched.firstName && !!errors.firstName}
                  valid={touched.firstName && !errors.firstName}
                />
                <FormFeedback>{errors.firstName}</FormFeedback>
                <FormFeedback valid>Looks Good</FormFeedback>
              </Col>

              <Col md="6">
                <Label htmlFor="validationCustom02">Last Name</Label>
                <Input
                  id="validationCustom02"
                  name="lastName"
                  type="text"
                  placeholder="Enter your last-name"
                  value={values.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={touched.lastName && !!errors.lastName}
                  valid={touched.lastName && !errors.lastName}
                />
                <FormFeedback>{errors.lastName}</FormFeedback>
                <FormFeedback valid>Looks Good</FormFeedback>
              </Col>

              <Col md="12" className="mb-3">
                <Label htmlFor="exampleFormControlInput1">Email Address</Label>
                <Input
                  id="exampleFormControlInput1"
                  name="email"
                  type="email"
                  placeholder="cubatheme@gmail.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  invalid={touched.email && !!errors.email}
                  valid={touched.email && !errors.email}
                />
                <FormFeedback>{errors.email}</FormFeedback>
              </Col>

              <Col md="12">
                <FormGroup check>
                  <Input
                    id="flexCheckDefault"
                    name="terms"
                    type="checkbox"
                    checked={values.terms}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    invalid={touched.terms && !!errors.terms}
                  />
                  <Label htmlFor="flexCheckDefault" check>
                    You accept our Terms and Privacy Policy by clicking Submit below.
                  </Label>
                  <FormFeedback>{errors.terms}</FormFeedback>
                </FormGroup>

                <Button color="primary" type="submit">
                  SignUp
                </Button>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    </ModalBody>
  );
};
export default ThemeModalForm;

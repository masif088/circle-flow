import "@/lib/firebase";
import {
  AgreeTermsConditions,
  CreateAccount,
  CreateYourAccount,
  EmailAddress,
  Href,
  Password,
  PrivacyPolicy,
  SignIn,
  YourName,
} from "@/constants";
import { LoginFormProp } from "@/types/authentication";
import Link from "next/link";
import { ChangeEvent, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import CommonLogo from "./CommonLogo";
import SocialLinks from "./SocialLinks";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createUser } from "@dataconnect/generated";

const RegisterForm: React.FC<LoginFormProp> = ({ logoClass }) => {
  const router = useRouter();
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const toggle = () => setPasswordVisible(!isPasswordVisible);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      lastName: "",
      email: "",
      password: "",
      checkbox1: false,
    },
  });
  const formData = watch();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    setValue(id as keyof typeof formData, type === "checkbox" ? checked : value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = handleSubmit(async () => {
    const { name, lastName, email, password } = formData;
    reset({ name: "", lastName: "", email: "", password: "", checkbox1: false });

    try {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (!apiKey || apiKey === "your_firebase_api_key") {
        toast.error("Firebase is not configured yet.");
        return;
      }

      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Set profile display name
      const displayName = `${name} ${lastName}`.trim();
      await updateProfile(user, { displayName });

      // 3. Save user info to Firestore with uid as document key
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, {
        uid: user.uid,
        email: user.email,
        displayName,
        photoURL: user.photoURL || "",
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      }, { merge: true });

      // Save user to SQL Connect (PostgreSQL)
      try {
        await createUser({
          id: user.uid,
          username: displayName,
          email: user.email || "",
        });
      } catch (dcError) {
        console.error("Error saving user to SQL Connect:", dcError);
      }

      // 4. Authenticate session with NextAuth
      const idToken = await user.getIdToken();
      const result = await signIn("credentials", {
        idToken,
        redirect: false,
        callbackUrl: "/dashboard/default",
      });

      if (result?.ok) {
        toast.success("Account created and logged in successfully!");
        router.push("/dashboard/default");
      } else {
        toast.error("Account created, but session sync failed. Please try logging in.");
        router.push("/auth/login");
      }
    } catch (error: any) {
      console.error("Firebase Registration Error:", error);
      toast.error(error.message || "Failed to create account.");
    }
  });

  return (
    <div>
      <div>
        <CommonLogo logoClass={logoClass} />
      </div>
      <div className="login-main create-account">
        <Form className="theme-form" onSubmit={onSubmit}>
          <h4>{CreateYourAccount}</h4>
          <p>{"Enter your personal details to create account"}</p>
          <FormGroup>
            <Col>
              <Label className="pt-0">{YourName}</Label>
            </Col>
            <Row className="g-2">
              <Col xs="6">
                <Input
                  {...register("name", { required: "Name is required" })}
                  type="text"
                  id="name"
                  required
                  placeholder="First name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                {errors.name && <span className="text-danger">{errors.name.message}</span>}
              </Col>
              <Col xs="6">
                <Input
                  {...register("lastName", { required: "LastName is required" })}
                  type="text"
                  id="lastName"
                  required
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
                {errors.lastName && <span className="text-danger">{errors.lastName.message}</span>}
              </Col>
            </Row>
          </FormGroup>
          <FormGroup>
            <Col>
              <Label>{EmailAddress}</Label>
            </Col>
            <Input
              {...register("email", { required: "Email is required" })}
              type="email"
              id="email"
              required
              placeholder="Test@gmail.com"
              value={formData.email}
              onChange={handleInputChange}
            />
            {errors.email && <span className="text-danger">{errors.email.message}</span>}
          </FormGroup>
          <FormGroup>
            <Col>
              <Label>{Password}</Label>
            </Col>
            <div className="form-input position-relative">
              <Input
                {...register("password", { required: "Password is required" })}
                type={isPasswordVisible ? "text" : "password"}
                autoComplete="off"
                id="password"
                required
                placeholder="*********"
                value={formData.password}
                onChange={handleInputChange}
              />
              <div className="show-hide" onClick={toggle}>
                <span className={!isPasswordVisible ? "show" : ""}>{!isPasswordVisible ? "show" : "hide"}</span>
              </div>
              {errors.password && <span className="text-danger">{errors.password.message}</span>}
            </div>
          </FormGroup>
          <FormGroup className="mb-0">
            <div className="form-check">
              <Input
                id="checkbox1"
                type="checkbox"
                className="checkbox-primary"
                checked={formData.checkbox1}
                onChange={handleInputChange}
              />
              <Label className="text-muted" htmlFor="checkbox1">
                {AgreeTermsConditions}
              </Label>
              <Link className="ms-2" href={Href}>
                {PrivacyPolicy}
              </Link>
            </div>
            <Button color="primary" className="w-100 mt-3" block>
              {CreateAccount}
            </Button>
          </FormGroup>
          <SocialLinks logtext={"Already have an account?"} btntext={SignIn} register={true} />
        </Form>
      </div>
    </div>
  );
};
export default RegisterForm;

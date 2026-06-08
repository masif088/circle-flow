import {
  DefaultRoute,
  EmailAddress,
  ForgotPassword,
  Href,
  ImagePath,
  Password,
  RememberPassword,
  SignIn,
  SignInAccount,
} from "@/constants";
import { signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Button, Col, Form, FormGroup, Input, Label } from "reactstrap";
import SocialLinks from "../authentication/common/SocialLinks";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { createUser } from "@dataconnect/generated";

const LoginForm = () => {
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
      email: "Test@gmail.com",
      password: "test123",
      checkbox1: false,
    },
  });
  const router = useRouter();

  const formData = watch();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    setValue(
      id as keyof typeof formData,
      type === "checkbox" ? checked : value,
      {
        shouldValidate: true,
        shouldDirty: true,
      }
    );
  };

  const onSubmit = handleSubmit(async () => {
    const email = formData.email;
    const password = formData.password;
    reset({ email: "", password: "", checkbox1: false });

    try {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (!apiKey || apiKey === "your_firebase_api_key") {
        // Fallback mock login for development
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
          callbackUrl: "/dashboard/default",
        });

        if (result?.ok) {
          toast.success("Successfully logged in (Fallback dev mode)");
          router.push("/dashboard/default");
        } else {
          toast.error("Invalid credentials.");
        }
        return;
      }

      // 1. Authenticate with Firebase Client SDK
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      const displayName = user.displayName || user.email?.split("@")[0] || "User";

      // Save user info to Firestore with uid as document key
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, {
        uid: user.uid,
        email: user.email,
        displayName,
        photoURL: user.photoURL || "",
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

      const idToken = await user.getIdToken();

      // 2. Synchronize session with NextAuth
      const result = await signIn("credentials", {
        idToken,
        redirect: false,
        callbackUrl: "/dashboard/default",
      });

      if (result?.ok) {
        toast.success("Successfully logged in with Firebase!");
        router.push("/dashboard/default");
      } else {
        toast.error("Failed to establish session.");
      }
    } catch (error: any) {
      console.error("Firebase Login Error:", error);
      toast.error(error.message || "Failed to authenticate.");
    }
  });

  return (
    <div>
      <div>
        <Link className="logo" href={DefaultRoute}>
          <Image
            className="img-fluid for-light"
            src={`${ImagePath}/logo/logo.png`}
            alt="loginpage"
            width={100}
            height={100}
            unoptimized
          />
          <Image
            className="img-fluid for-dark"
            src={`${ImagePath}/logo/logo_dark.png`}
            alt="loginpage"
            width={100}
            height={100}
            unoptimized
          />
        </Link>
      </div>
      <div className="login-main">
        <Form className="theme-form" onSubmit={onSubmit}>
          <h4>{SignInAccount}</h4>
          <p>{"Enter your email & password to login"}</p>
          <FormGroup>
            <Col>
              <Label>{EmailAddress}</Label>
            </Col>
            <Input
              {...register("email", { required: "Email is required" })}
              type="email"
              required
              placeholder="Test@gmail.com"
              id="email"
              value={formData.email}
              onChange={handleInputChange}
            />
            {errors.email && (
              <span className="text-danger">{errors.email.message}</span>
            )}
          </FormGroup>
          <FormGroup>
            <Col>
              <Label>{Password}</Label>
            </Col>
            <div className="form-input position-relative">
              <Input
                {...register("password", { required: "Password is required" })}
                type={isPasswordVisible ? "text" : "password"}
                name="login[password]"
                autoComplete="off"
                required
                placeholder="*********"
                id="password"
                value={formData.password}
                onChange={handleInputChange}
              />
              {errors.password && (
                <span className="text-danger">{errors.password.message}</span>
              )}
              <div className="show-hide" onClick={toggle}>
                <span className={!isPasswordVisible ? "show" : ""}>
                  {!isPasswordVisible ? "show" : "hide"}
                </span>
              </div>
            </div>
          </FormGroup>
          <FormGroup className="mb-0">
            <div className="form-check form-group">
              <Input
                id="checkbox1"
                type="checkbox"
                className="checkbox-primary"
                checked={formData.checkbox1}
                onChange={handleInputChange}
              />
              <Label className="text-muted" htmlFor="checkbox1">
                {RememberPassword}
              </Label>
              <Link className="link" href={Href}>
                {ForgotPassword}
              </Link>
            </div>
            <div className="text-end">
              <Button color="primary" block className="w-100 mt-3">
                {SignIn}
              </Button>
            </div>
          </FormGroup>
          <SocialLinks />
        </Form>
      </div>
    </div>
  );
};
export default LoginForm;

"use client";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import React from "react";
import { IForm } from "../../types";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "@/libs/validations";
import styles from "./index.module.scss";
import Input from "@/components/input";
import Button from "@/components/button";

const Form = () => {
  const router = useRouter();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IForm>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: IForm) => {
    const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
    const json = await res.json();
    const user = json.results[0];

    login({
      name: { first: user.name.first, last: user.name.last },
      email: user.email,
      phone: data.phone,
    });

    router.push("/dashboard");
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <h1 className={styles.title}>Login</h1>
      <Input
        label="Phone Number"
        type="text"
        placeholder="09XXXXXXXXX"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Button label={isSubmitting ? "Loading..." : "Login"} type="submit" />
    </form>
  );
};

export default Form;

import { registerSchema, registerSchemaWithRefine, type RegisterFormSchemaType } from "@/utlis/RegisterSchema";

import {
    Field,
    FieldError,
    FieldLabel,
} from "../ui/field";

import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";


const RegisterForm = () => {
    const form = useForm<RegisterFormSchemaType, any>({
        resolver: zodResolver(registerSchemaWithRefine),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
        mode: "onChange",
        reValidateMode: "onChange",
    });

    return (
        <>
            <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-rhf-demo-name">Name</FieldLabel>
                        <Input {...field} id="form-rhf-demo-name" placeholder="Name" />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />
            <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-rhf-demo-email">Email</FieldLabel>
                        <Input {...field} id="form-rhf-demo-email" placeholder="Email" />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />
            <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-rhf-demo-password">Password</FieldLabel>
                        <Input
                            {...field}
                            id="form-rhf-demo-password"
                            type="password"
                            placeholder="Password"
                        />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />
            <Controller
                name="confirmPassword"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-rhf-demo-confirmPassword">
                            Confirm Password
                        </FieldLabel>
                        <Input
                            {...field}
                            id="form-rhf-demo-confirmPassword"
                            type="password"
                            placeholder="Confirm Password"
                         
                        />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />
        </>
    );
};

export default RegisterForm;

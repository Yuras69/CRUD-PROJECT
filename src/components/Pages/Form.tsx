
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "../ui/input";
import { formSchema, type FormSchemaType } from "../../utlis/Schema";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";

import {
  Field,
  FieldError,
  FieldLabel,
} from "../ui/field";


export function BugReportForm() {
  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      variant: [],
      stock: 0,
      solditems: 0,
      rating: 0,
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  return (

    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Form</CardTitle>
        <CardDescription>
          Help us improve by reporting bugs you encounter.
        </CardDescription>
      </CardHeader>
    
      <CardContent>
        <form>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-string">
                Name
              </FieldLabel>
              <Input {...field} placeholder="Name" />
              {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
            </Field>
          )
        }
        />
         <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-string">
                Description
              </FieldLabel>
              <Input {...field} placeholder="Description" />
              {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
            </Field>
          )
        }
        />
         <Controller
          name="variant"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-string">
                Variant
              </FieldLabel>
              <Input {...field} placeholder="Variant" />
              {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
            </Field>
          )
        }
        />
         <Controller
          name="stock"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-number">
                Stock
              </FieldLabel>
              <Input
                {...field}
                type="number"
                placeholder="Stock"
                onChange={(e) => field.onChange(e.target.value === "" ? "" : Number(e.target.value))}
                value={field.value as any}
              />
              {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
            </Field>
          )
        }
        />
         <Controller
          name="solditems"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-string">
                Sold Items
              </FieldLabel>
              <Input
                {...field}
                type="number"
                placeholder="Sold Items"
                onChange={(e) => field.onChange(e.target.value === "" ? "" : Number(e.target.value))}
                value={field.value as any}
              />
              {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
            </Field>
          )
        }
        />
         <Controller
          name="rating"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-string">
                Rating
              </FieldLabel>
              <Input
                {...field}
                type="number"
                placeholder="Rating"
                onChange={(e) => field.onChange(e.target.value === "" ? "" : Number(e.target.value))}
                value={field.value as any}
              />
              {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
            </Field>
          )
        }
        />
        </form>
      </CardContent>

    </Card>
  );
}
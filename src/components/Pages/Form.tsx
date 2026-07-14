
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "../ui/input";
import { formSchema, type FormOutputType, type FormSchemaType } from "../../utlis/Schema";
import { Button } from "../ui/button";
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

import { toast } from "sonner"
import { axiosInstance } from "../../components/Instance/axisoinstance"



export function BugReportForm() {
  const form = useForm<FormSchemaType,any,FormOutputType>({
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

  const initialValues: FormSchemaType = {
    name: "",
    description: "",
    variant: [],
    stock: 0,
    solditems: 0,
    rating: 0,
  }

  const onSubmit = async (data: FormOutputType) => {
    console.log("submit", data)
    const response =await axiosInstance.post("/article", data)
    console.log(response.data)
    try {
      if (response.status === 200) {
          (response.data)
        }
      } 
      catch (error) {
        console.error("Error fetching products:", error)
      }

    toast("Form submitted", {
      description: "Your form was submitted successfully.",
      action: {
        label: "Undo",
        onClick: () => {
          form.reset(data)
        },
      },
    })
  }

  const handleDelete = () => {
    const snapshot = form.getValues()
    form.reset(initialValues)
    toast("Form cleared", {
      description: "All fields were reset.",
      action: {
        label: "Undo",
        onClick: () => {
          form.reset(snapshot)
        },
      },
    })
  }

  return (

    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Form</CardTitle>
        <CardDescription>
          Help us improve by reporting bugs you encounter.
        </CardDescription>
      </CardHeader>
    
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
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
                <Input
                  placeholder="Variant (comma separated)"
                  value={Array.isArray(field.value) ? field.value.join(", ") : ""}
                  onChange={(e) => {
                    const val = e.target.value
                    const arr = val === "" ? [] : val.split(",").map((s) => s.trim()).filter(Boolean)
                    field.onChange(arr)
                  }}
                />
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
        <Button type="submit" variant="default">
          Submit
        </Button>
        <Button type="button" variant="destructive" onClick={handleDelete}>
          Delete
        </Button>
        </form>
      </CardContent>

    </Card>
  );
}
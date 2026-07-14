import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "../ui/input";
import { formSchema, type FormOutputType, type FormSchemaType } from "../../utlis/Schema";
import { axiosInstance } from "../../components/Instance/axisoinstance"


import { useState } from "react";
import { toast } from "sonner";
import { data } from "react-router-dom";
import { Button } from "@base-ui/react/button";

const DetailsForm = () => {
  const [article, setArticle] = useState<FormOutputType>();
  const [error, setError] = useState<string>();
  const { register, handleSubmit } = useForm<FormSchemaType>();

  const onSubmit = async (data: { id: string }) => {
    console.log("Get Details", data);
    try {
      const response = await axiosInstance.get(`article/${data.id}`);
      console.log(response.data);

      if (response.status === 200) {
        setArticle(response.data);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setError("Failed to fetch article details.");
    }
  };
    toast("Form submitted", {
      description: "Your form was submitted successfully.",
      action: {
        label: "Undo",
        },
      })

  return (
    <div>
      <form onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ id: "" });
      }}>    
        <Input type="text" placeholder="ID" {...register("id")} />
        <br />
        <Button type="submit">
          Get Details
        </Button>
      </form>
    </div>
  );
};

export default DetailsForm;

function register(arg0: string): import("react").JSX.IntrinsicAttributes & import("react").ClassAttributes<HTMLInputElement> & import("react").InputHTMLAttributes<HTMLInputElement> {
    throw new Error("Function not implemented.");
}

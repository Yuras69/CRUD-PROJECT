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

  const onSubmit: SubmitHandler<FormSchemaType> = async (data) => {
    console.log("Get Details", data);
    try {
      const response = await axiosInstance.get(`article/${data.id}`);
      console.log(response.data);

      if (response.status === 200) {
        setArticle(response.data);
        toast("Article details fetched successfully.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setError("Failed to fetch article details.");
      toast.error("Failed to fetch article details.");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>    
        <Input type="text" placeholder="ID" {...register("id")} />
        <br />
        <Button type="submit">
          Get Details
        </Button>
        {error && <p className="text-red-500">{error}</p>}
        {article && (
            <div key={article.id}>
                <p>Name: {article.name}</p>
                <p>Stock: {article.stock}</p>
                <p>Sold Items: {article.solditems}</p>
                <p>Rating: {article.rating}</p>
                <p>Description: {article.description}</p>
                <p>Variant: {article.variant.join(", ")}</p>
            </div>  
        )}
      </form>
    </div>
  );
};

export default DetailsForm;
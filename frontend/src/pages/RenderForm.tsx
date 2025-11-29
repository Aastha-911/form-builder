import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { publicApi } from "../api/api";   // ⬅ use public API
import { useForm } from "react-hook-form";
import { Box, Button, Text, VStack } from "@chakra-ui/react";
import DynamicField from "../components/DynamicField";
import type { Form } from "../types";

export default function RenderForm() {
  const { id } = useParams();
  const [form, setForm] = useState<Form | null>(null);
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    if (!id) return;

    publicApi.get(`/${id}`).then((res) => setForm(res.data));
  }, [id]);

  const onSubmit = async (data: any) => {
    if (!id) return;

    await publicApi.post(`/${id}/submit`, data);
    alert("Submitted Successfully");
  };

  if (!form) return <Text>Loading...</Text>;

  return (
    <Box p={6} px={80}>
      <Text fontSize="2xl" mb={2}>{form.title}</Text>
      <Text mb={4}>{form.description}</Text>

      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4} mt={4}>
          {form.fields
            .sort((a, b) => a.order - b.order)
            .map((field) => (
              <DynamicField
                key={field._id || field.name}
                field={field}
                register={register}
              />
            ))}
        </VStack>

        <Button colorScheme="blue" mt={4} type="submit">
          Submit
        </Button>
      </form>
    </Box>
  );
}

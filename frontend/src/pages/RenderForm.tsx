import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { publicApi } from "../api/api";
import { useForm } from "react-hook-form";
import { Box, Button, Text, VStack } from "@chakra-ui/react";
import DynamicField from "../components/DynamicField";
import type { Form, Field } from "../types";

export default function RenderForm() {
  const { id } = useParams();
  const [form, setForm] = useState<Form | null>(null);
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    if (!id) return;

    publicApi.get(`/forms/${id}`).then((res) => {
      setForm(res.data);
    });
  }, [id]);

  const onSubmit = async (data: any) => {
    if (!id) return;

    await publicApi.post(`/forms/${id}/submit`, data);
    alert("Submitted Successfully");
  };

  if (!form) return <Text>Loading...</Text>;

  const renderFields = (fields: Field[]) => {
    return fields
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((field) => (
        <Box key={field._id || field.name} width="100%">
          <DynamicField field={field} register={register} />

          {field.nestedFields && field.nestedFields.length > 0 && (
            <Box pl={6} mt={2} borderLeft="2px solid #ddd">
              {renderFields(field.nestedFields)}
            </Box>
          )}
        </Box>
      ));
  };

  return (
    <Box p={6} px={80}>
      <Text fontSize="2xl" mb={2}>
        {form.title}
      </Text>
      <Text mb={4}>{form.description}</Text>

      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4} mt={4}>
          {renderFields(form.fields)}
        </VStack>

        <Button colorScheme="blue" mt={4} type="submit">
          Submit
        </Button>
      </form>
    </Box>
  );
}

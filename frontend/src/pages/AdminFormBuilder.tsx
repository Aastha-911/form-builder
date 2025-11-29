import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { adminApi, publicApi } from "../api/api";
import type { Form } from "../types";
import FieldEditor from "../components/FieldEditor";
import { Box, Button, Input, Text, VStack, useToast } from "@chakra-ui/react";

export default function AdminFormBuilder() {
  const { id } = useParams();
  console.log("Current ID:", id);

  const toast = useToast();
  const [isLoading, setIsLoading] = useState(true);

  const [form, setForm] = useState<Form>({
    title: "",
    description: "",
    fields: [],
  });

  useEffect(() => {
    console.log("useEffect triggered with id:", id);

    if (!id) {
      console.error("ID is undefined!");
      setIsLoading(false);
      return;
    }

    if (id === "new") {
      setIsLoading(false);
      return;
    }
    publicApi
      .get(`/${id}`)
      .then((res) => {
        setForm(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error loading form:", err);
        toast({
          title: "Error loading form",
          status: "error",
        });
        setIsLoading(false);
      });
  }, [id, toast]);
  const saveForm = async () => {
    try {
      if (id === "new") {
        await adminApi.post("/forms", form);
      } else {
        await adminApi.put(`/forms/${id}`, form);
      }

      toast({
        title: "Form saved successfully!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: "Error saving form",
        status: "error",
      });
    }
  };

  if (isLoading) {
    return <Box p={6}>Loading...</Box>;
  }

  return (
    <Box p={6} px={80}>
      <Text fontSize="2xl" mb={4}>
        Form Builder
      </Text>

      <Input
        placeholder="Form Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <Input
        placeholder="Description"
        mt={2}
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <Button
        mt={4}
        onClick={() =>
          setForm({
            ...form,
            fields: [
              ...form.fields,
              {
                label: "",
                type: "text",
                name: "",
                required: false,
                order: form.fields.length + 1,
              },
            ],
          })
        }
      >
        Add Field
      </Button>

      <VStack mt={4} spacing={4} align="stretch">
        {form.fields.map((field, index) => (
          <FieldEditor
            key={index}
            field={field}
            onChange={(updatedField) => {
              const newFields = [...form.fields];
              newFields[index] = updatedField;
              setForm({ ...form, fields: newFields });
            }}
            onDelete={() => {
              setForm({
                ...form,
                fields: form.fields.filter((_, i) => i !== index),
              });
            }}
          />
        ))}
      </VStack>

      <Button colorScheme="blue" mt={6} onClick={saveForm}>
        Save Form
      </Button>
    </Box>
  );
}

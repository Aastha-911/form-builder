import { useEffect, useState } from "react";
import { publicApi } from "../api/api";   // ⬅ use public API
import { Link } from "react-router-dom";
import { Box, Button, Text, VStack } from "@chakra-ui/react";
import type { Form } from "../types";

export default function UserForms() {
  const [forms, setForms] = useState<Form[]>([]);

  useEffect(() => {
    publicApi.get("/")
      .then((res) => setForms(res.data))
      .catch((err) => console.error("Failed to load forms", err));
  }, []);

  return (
    <Box p={6}>
      <Text fontSize="2xl" mb={4}>Available Forms</Text>

      <VStack spacing={4} mt={4} align="stretch">
        {forms.map((form) => (
          <Box borderWidth={1} p={4} borderRadius="md" key={form._id}>
            <Text fontWeight="bold">{form.title}</Text>
            <Link to={`/form/${form._id}`}>
              <Button mt={2} colorScheme="blue">
                Fill Form
              </Button>
            </Link>
          </Box>
        ))}
      </VStack>
    </Box>
  );
}

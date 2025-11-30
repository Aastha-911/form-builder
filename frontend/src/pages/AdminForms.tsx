import { useEffect, useState } from "react";
import { adminApi } from "../api/api";
import { Link } from "react-router-dom";
import { Button, Box, Text, VStack } from "@chakra-ui/react";
import type { Form } from "../types";

export default function AdminForms() {
  const [forms, setForms] = useState<Form[]>([]);

  useEffect(() => {
    adminApi
      .get("/")
      .then((res) => setForms(res.data))
      .catch((err) => console.error("Failed to load admin forms", err));
  }, []);

  return (
    <Box p={6} px={80}>
      <Text fontSize="2xl" mb={4}>
        Admin Forms
      </Text>

      <Link to="/admin/forms/new">
        <Button colorScheme="blue" mb={4}>
          Create New Form
        </Button>
      </Link>

      <VStack spacing={4} align="stretch">
        {forms.map((form) => (
          <Box key={form._id} p={4} borderWidth={1} borderRadius="md">
            <Text fontWeight="bold">{form.title}</Text>

            <Link to={`/admin/forms/${form._id}`}>
              <Button mt={2} size="sm" colorScheme="green">
                Edit
              </Button>
            </Link>
          </Box>
        ))}
      </VStack>
    </Box>
  );
}

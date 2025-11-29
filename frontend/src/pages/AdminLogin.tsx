import { useState } from "react";
import { Box, Button, Input, Heading, VStack, Text } from "@chakra-ui/react";
import { adminLogin } from "../api/admin";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setError("");

      await adminLogin(email, password);

      window.location.href = "/admin/forms"; // redirect
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      maxW="400px"
      mx="auto"
      mt="80px"
      p="6"
      borderWidth="1px"
      borderRadius="lg"
      boxShadow="md"
    >
      <Heading size="lg" mb="6" textAlign="center">
        Admin Login
      </Heading>

      <VStack spacing="4">
        <Input
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="Admin Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <Text color="red.400">{error}</Text>}

        <Button colorScheme="teal" width="100%" onClick={handleLogin}>
          Login
        </Button>
      </VStack>
    </Box>
  );
}

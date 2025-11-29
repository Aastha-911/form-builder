import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, Flex, Link, Button, Spacer } from "@chakra-ui/react";

export default function Navbar() {
  const location = useLocation();

  // Helper to highlight active link
  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <Box bg="gray.100" px={8} py={4} boxShadow="sm">
      <Flex align="center">
        {/* Left Nav Links */}
        <Flex gap={6}>
          <Link
            as={RouterLink}
            to="/"
            fontWeight={isActive("/") ? "bold" : "normal"}
          >
            User Forms
          </Link>

          <Link
            as={RouterLink}
            to="/admin"
            fontWeight={isActive("/admin") ? "bold" : "normal"}
          >
            Admin Forms
          </Link>

          <Link
            as={RouterLink}
            to="/admin/form/new"
            fontWeight={isActive("/admin/form/new") ? "bold" : "normal"}
          >
            Create Form
          </Link>
        </Flex>

        <Spacer />

        {/* Right side (optional) */}
        <Button
          size="sm"
          colorScheme="red"
          variant="outline"
          onClick={() => alert("Implement logout logic")}
        >
          Logout
        </Button>
      </Flex>
    </Box>
  );
}

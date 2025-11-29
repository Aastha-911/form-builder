import type { Field } from "../types";
import { Box, Input, Select, Checkbox, Button, Flex } from "@chakra-ui/react";

interface Props {
  field: Field;
  onChange: (updatedField: Field) => void;
  onDelete: () => void;
}

export default function FieldEditor({ field, onChange, onDelete }: Props) {
  return (
    <Box borderWidth={1} p={4} borderRadius="md">
      <Input
        placeholder="Label"
        value={field.label}
        onChange={(e) => onChange({ ...field, label: e.target.value })}
      />

      <Select
        mt={2}
        value={field.type}
        onChange={(e) => onChange({ ...field, type: e.target.value })}
      >
        <option value="text">Text</option>
        <option value="textarea">Textarea</option>
        <option value="number">Number</option>
        <option value="email">Email</option>
        <option value="date">Date</option>
        <option value="checkbox">Checkbox</option>
        <option value="radio">Radio</option>
        <option value="select">Select</option>
      </Select>

      <Input
        mt={2}
        placeholder="Name"
        value={field.name}
        onChange={(e) => onChange({ ...field, name: e.target.value })}
      />

      <Flex mt={3} align="center" justify="space-between">
        <Checkbox
          isChecked={field.required}
          onChange={(e) => onChange({ ...field, required: e.target.checked })}
        >
          Required
        </Checkbox>

        <Button colorScheme="red" onClick={onDelete}>
          Delete Field
        </Button>
      </Flex>
    </Box>
  );
}

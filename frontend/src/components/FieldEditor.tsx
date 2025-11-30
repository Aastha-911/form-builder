import type { Field, FieldOption } from "../types";
import {
  Box,
  Input,
  Select,
  Checkbox,
  Button,
  Flex,
  Text,
  VStack,
} from "@chakra-ui/react";

interface Props {
  field: Field;
  onChange: (updatedField: Field) => void;
  onDelete: () => void;
}

export default function FieldEditor({ field, onChange, onDelete }: Props) {
  // -------------------------------
  // Add Option
  // -------------------------------
  const addOption = () => {
    const updated = [
      ...(field.options || []),
      { label: "", value: "", children: [] },
    ];
    onChange({ ...field, options: updated });
  };

  // -------------------------------
  // Update Option
  // -------------------------------
  const updateOption = (index: number, key: keyof FieldOption, value: any) => {
    const updated = [...(field.options || [])];
    updated[index] = {
      ...updated[index],
      [key]: value,
    };
    onChange({ ...field, options: updated });
  };

  // -------------------------------
  // Delete Option
  // -------------------------------
  const deleteOption = (index: number) => {
    const updated = (field.options || []).filter((_, i) => i !== index);
    onChange({ ...field, options: updated });
  };

  // -------------------------------
  // Update Validation
  // -------------------------------
  const updateValidation = (key: string, value: any) => {
    onChange({
      ...field,
      validation: {
        ...field.validation,
        [key]: value,
      },
    });
  };

  return (
    <Box borderWidth={1} p={4} borderRadius="lg" bg="white">
      {/* -----------------------------------------
          LABEL
      ------------------------------------------ */}
      <Input
        placeholder="Label"
        value={field.label}
        onChange={(e) => onChange({ ...field, label: e.target.value })}
      />

      {/* -----------------------------------------
          TYPE SELECTOR
      ------------------------------------------ */}
      <Select
        mt={3}
        value={field.type}
        onChange={(e) =>
          onChange({
            ...field,
            type: e.target.value,
            options: ["select", "radio", "checkbox"].includes(e.target.value)
              ? field.options || []
              : undefined,
          })
        }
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

      {/* -----------------------------------------
          NAME
      ------------------------------------------ */}
      <Input
        mt={3}
        placeholder="Unique Name"
        value={field.name}
        onChange={(e) => onChange({ ...field, name: e.target.value })}
      />

      {/* -----------------------------------------
          ORDER
      ------------------------------------------ */}
      <Input
        mt={3}
        type="number"
        placeholder="Order"
        value={field.order}
        onChange={(e) => onChange({ ...field, order: Number(e.target.value) })}
      />

      {/* -----------------------------------------
          OPTIONS (Radio / Select / Checkbox)
      ------------------------------------------ */}
      {["radio", "select", "checkbox"].includes(field.type) && (
        <Box mt={5}>
          <Text fontWeight="bold" mb={2}>
            Options
          </Text>

          <VStack spacing={3} align="stretch">
            {(field.options || []).map((opt, index) => (
              <Box
                key={index}
                p={3}
                borderWidth={1}
                borderRadius="md"
                bg="gray.50"
              >
                <Input
                  placeholder="Option Label"
                  value={opt.label}
                  onChange={(e) => updateOption(index, "label", e.target.value)}
                />

                <Input
                  mt={2}
                  placeholder="Option Value"
                  value={opt.value}
                  onChange={(e) => updateOption(index, "value", e.target.value)}
                />

                <Button
                  w="full"
                  mt={2}
                  colorScheme="red"
                  onClick={() => deleteOption(index)}
                >
                  Delete Option
                </Button>
              </Box>
            ))}
          </VStack>

          <Button mt={3} w="full" colorScheme="blue" onClick={addOption}>
            Add Option
          </Button>
        </Box>
      )}

      {/* -----------------------------------------
          VALIDATION
      ------------------------------------------ */}
      <Box mt={5}>
        <Text fontWeight="bold" mb={2}>
          Validation
        </Text>

        {field.type === "text" && (
          <>
            <Input
              mt={2}
              placeholder="Min Length"
              value={field.validation?.min || ""}
              onChange={(e) => updateValidation("min", Number(e.target.value))}
            />
            <Input
              mt={2}
              placeholder="Max Length"
              value={field.validation?.max || ""}
              onChange={(e) => updateValidation("max", Number(e.target.value))}
            />
            <Input
              mt={2}
              placeholder="Regex Pattern"
              value={field.validation?.regex || ""}
              onChange={(e) => updateValidation("regex", e.target.value)}
            />
          </>
        )}

        {field.type === "number" && (
          <>
            <Input
              mt={2}
              placeholder="Min Value"
              value={field.validation?.min || ""}
              onChange={(e) => updateValidation("min", Number(e.target.value))}
            />
            <Input
              mt={2}
              placeholder="Max Value"
              value={field.validation?.max || ""}
              onChange={(e) => updateValidation("max", Number(e.target.value))}
            />
          </>
        )}

        {field.type === "date" && (
          <>
            <Input
              mt={2}
              type="date"
              placeholder="Min Date"
              value={field.validation?.min || ""}
              onChange={(e) => updateValidation("min", e.target.value)}
            />
            <Input
              mt={2}
              type="date"
              placeholder="Max Date"
              value={field.validation?.max || ""}
              onChange={(e) => updateValidation("max", e.target.value)}
            />
          </>
        )}
      </Box>

      {/* -----------------------------------------
          REQUIRED + DELETE
      ------------------------------------------ */}
      <Flex mt={5} justify="space-between" align="center">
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

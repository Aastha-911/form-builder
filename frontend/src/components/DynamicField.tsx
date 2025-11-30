import {
  Input,
  Textarea,
  Checkbox,
  Select,
  Text,
  RadioGroup,
  Stack,
  Radio,
} from "@chakra-ui/react";

interface Option {
  label: string;
  value: string;
  children?: Option[];
}

interface Field {
  name: string;
  label: string;
  type: string;
  options?: Option[];
}

interface Props {
  field: Field;
  register: any;
}

export default function DynamicField({ field, register }: Props) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <Text fontWeight="medium" mb={1}>
        {field.label}
      </Text>

      {/* TEXT */}
      {field.type === "text" && <Input {...register(field.name)} />}

      {/* NUMBER */}
      {field.type === "number" && (
        <Input type="number" {...register(field.name)} />
      )}

      {/* EMAIL */}
      {field.type === "email" && (
        <Input type="email" {...register(field.name)} />
      )}

      {/* DATE */}
      {field.type === "date" && <Input type="date" {...register(field.name)} />}

      {/* TEXTAREA */}
      {field.type === "textarea" && <Textarea {...register(field.name)} />}

      {/* SELECT */}
      {field.type === "select" && (
        <Select placeholder="Select option" {...register(field.name)}>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      )}

      {/* RADIO GROUP */}
      {field.type === "radio" && (
        <RadioGroup>
          <Stack direction="column">
            {field.options?.map((opt) => (
              <Radio
                key={opt.value}
                value={opt.value}
                {...register(field.name)}
              >
                {opt.label}
              </Radio>
            ))}
          </Stack>
        </RadioGroup>
      )}

      {/* CHECKBOX GROUP */}
      {field.type === "checkbox" && (
        <Stack direction="column">
          {field.options?.map((opt) => (
            <Checkbox
              key={opt.value}
              value={opt.value}
              {...register(field.name)}
            >
              {opt.label}
            </Checkbox>
          ))}
        </Stack>
      )}
    </div>
  );
}

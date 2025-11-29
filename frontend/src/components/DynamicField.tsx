import { Input, Textarea, Checkbox, Select, Text } from "@chakra-ui/react";

export default function DynamicField({ field, register }: any) {
  return (
    <div>
      <Text mb={1}>{field.label}</Text>

      {field.type === "text" && <Input {...register(field.name)} />}
      {field.type === "number" && (
        <Input type="number" {...register(field.name)} />
      )}
      {field.type === "email" && (
        <Input type="email" {...register(field.name)} />
      )}
      {field.type === "date" && <Input type="date" {...register(field.name)} />}
      {field.type === "textarea" && <Textarea {...register(field.name)} />}

      {field.type === "select" && (
        <Select {...register(field.name)}>
          {field.options?.map((opt: string, i: number) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
        </Select>
      )}

      {field.type === "radio" &&
        field.options?.map((opt: string, i: number) => (
          <label key={i}>
            <input type="radio" value={opt} {...register(field.name)} />
            {opt}
          </label>
        ))}

      {field.type === "checkbox" &&
        field.options?.map((opt: string, i: number) => (
          <Checkbox key={i} value={opt} {...register(field.name)}>
            {opt}
          </Checkbox>
        ))}
    </div>
  );
}

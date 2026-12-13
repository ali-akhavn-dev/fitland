import SelectField from "@/components/ui/SelectField";

function GenderField({ value, onChange, name, className }) {
  const genderOptions = [
    { value: "MALE", label: "مرد" },
    { value: "FEMALE", label: "زن" },
  ];

  return (
    <SelectField
      options={genderOptions}
      name={name}
      value={value}
      onChange={onChange}
      label="جنسیت"
      className={className}
    />
  );
}

export default GenderField
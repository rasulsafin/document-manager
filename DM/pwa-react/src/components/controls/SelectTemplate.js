import React from "react";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
} from "@mui/material";

export default function SelectTemplate(props) {
  const { name, label, value, onChange, options, ...other } = props;

  return (
    <FormControl
      variant="outlined"
      sx={{
        width: "100%",
        "& .MuiInputBase-root": {
          height: 45,
        },
      }}
    >
      <InputLabel>{label}</InputLabel>
      <MuiSelect
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        autoWidth={false}
        defaultValue=""
        MenuProps={{
          style: { zIndex: 2147483646 },
        }}
        {...other}
      >
        {options.map((item) => (
          <MenuItem key={item.id} value={item.id}>
            {item.name}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  );
}

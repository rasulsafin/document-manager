import React from "react";
import { FormControl, Select as MuiSelect } from "@mui/material";

export default function Select(props) {
  const { name, label, value, onChange, options, ...other } = props;

  return (
    <FormControl
      variant="outlined"
      fullWidth
      sx={{
        "& .MuiInputBase-root": {
          height: 35,
        },
      }}
    >
      <MuiSelect
        name={name}
        value={value}
        onChange={onChange}
        autoWidth={false}
        MenuProps={{
          style: { zIndex: 9999999 },
        }}
        {...other}
      />
    </FormControl>
  );
}

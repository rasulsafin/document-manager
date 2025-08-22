import React from "react";
import {
  FormControl,
  FormControlLabel,
  Checkbox as MuiCheckbox,
} from "@mui/material";

export default function Checkbox({ name, label, checked, onChange, disabled }) {
  return (
    <FormControl>
      <FormControlLabel
        control={
          <MuiCheckbox
            disabled={disabled}
            name={name}
            checked={checked}
            onChange={onChange}
            sx={{
                "&.Mui-checked": {
                    color: !disabled && "#D1DC00",
                },
            }}
          />
        }
        label={label}
      />
    </FormControl>
  );
}

import React from "react";
import PropTypes from "prop-types";
import { Autocomplete, TextField } from "@mui/material";

export default function AutoSelect({
  id,
  label,
  options = [],
  value,
  onChange,
  multi = false
}) {
  return (
    <Autocomplete
      id={id}
      fullWidth
      multiple={multi}
      options={options}
      value={multi ? value || [] : value || null}
      getOptionLabel={option => (option && option.label ? option.label : "")}
      isOptionEqualToValue={(option, val) =>
        option?.id === val?.id || option?.value === val?.value
      }
      onChange={(_event, newValue) => onChange(newValue)}
      sx={{ mt: 2 }}
      renderInput={params => (
        <TextField {...params} label={label} variant="standard" />
      )}
    />
  );
}

AutoSelect.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string.isRequired,
  options: PropTypes.array.isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  multi: PropTypes.bool
};

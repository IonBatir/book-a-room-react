import React from "react";
import PropTypes from "prop-types";
import { Box, IconButton, Snackbar, SnackbarContent } from "@mui/material";
import { CheckCircle, Error, Info, Close, Warning } from "@mui/icons-material";
import { green, amber } from "@mui/material/colors";

const variantIcon = {
  success: CheckCircle,
  warning: Warning,
  error: Error,
  info: Info
};

const variantSx = {
  success: { backgroundColor: green[600] },
  error: { backgroundColor: "error.dark" },
  info: { backgroundColor: "primary.dark" },
  warning: { backgroundColor: amber[700] }
};

function MySnackbarContent({ message, onClose, variant, ...other }) {
  const Icon = variantIcon[variant] || Info;

  return (
    <SnackbarContent
      sx={variantSx[variant] || variantSx.info}
      aria-describedby="client-snackbar"
      message={
        <Box
          component="span"
          id="client-snackbar"
          sx={{ display: "flex", alignItems: "center" }}
        >
          <Icon sx={{ fontSize: 20, opacity: 0.9, mr: 1 }} />
          {message}
        </Box>
      }
      action={[
        <IconButton
          key="close"
          aria-label="Close"
          color="inherit"
          onClick={onClose}
        >
          <Close sx={{ fontSize: 20 }} />
        </IconButton>
      ]}
      {...other}
    />
  );
}

MySnackbarContent.propTypes = {
  message: PropTypes.node,
  onClose: PropTypes.func,
  variant: PropTypes.oneOf(["success", "warning", "error", "info"]).isRequired
};

const CustomizedSnackbar = ({ open, variant, message, handleClose }) => (
  <Snackbar
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "left"
    }}
    open={open}
    autoHideDuration={6000}
    onClose={() => handleClose()}
  >
    <div>
      <MySnackbarContent
        onClose={() => handleClose()}
        variant={variant}
        message={message}
      />
    </div>
  </Snackbar>
);

CustomizedSnackbar.propTypes = {
  open: PropTypes.bool.isRequired,
  variant: PropTypes.oneOf(["success", "warning", "error", "info"]).isRequired,
  message: PropTypes.string,
  handleClose: PropTypes.func
};

export default CustomizedSnackbar;

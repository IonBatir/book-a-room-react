import React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField
} from "@mui/material";
import { AutoSelect } from "./";

class Modal extends React.Component {
  constructor(props) {
    super(props);
    this.state = { form: {}, loaded: false, editMode: false };
  }

  static getDerivedStateFromProps(props, state) {
    if (props.item && !state.loaded)
      return {
        form: props.item,
        loaded: true,
        editMode: true
      };
    if (!props.item && state.loaded) return { editMode: false, loaded: false };
    return null;
  }

  handleChange = name => event =>
    this.setState({
      form: {
        ...this.state.form,
        [name]: event && event.target ? event.target.value : event
      }
    });

  handleSubmit = () => {
    const { form } = this.state;

    this.state.editMode ? this.props.editItem(form) : this.props.addItem(form);
    this.props.handleCloseModal();
  };

  handleCloseModal = () => {
    this.setState({ form: {} });
    this.props.handleCloseModal();
  };

  checkFields = () => {
    for (let field of this.props.fields) {
      if (typeof this.state.form[field.id] === "undefined") return true;
    }
    return false;
  };

  render() {
    const { open, fields } = this.props;
    const { form, editMode } = this.state;
    return (
      <Dialog
        open={open}
        onClose={this.handleCloseModal}
        aria-labelledby="form-dialog-title"
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle id="form-dialog-title">
          {editMode ? "Edit" : "Add"} item
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Please {editMode ? "edit" : "fill"} the form below.
          </DialogContentText>
          <Box component="form" sx={{ display: "flex", flexWrap: "wrap" }}>
            {fields.map(field => {
              switch (field.type) {
                case "date":
                  return (
                    <TextField
                      fullWidth
                      key={field.id}
                      id={field.id}
                      label={field.label}
                      slotProps={{ inputLabel: { shrink: true } }}
                      value={form[field.id] || ""}
                      type="date"
                      onChange={this.handleChange(field.id)}
                      margin="normal"
                      variant="standard"
                    />
                  );
                case "number":
                  return (
                    <TextField
                      fullWidth
                      key={field.id}
                      id={field.id}
                      label={field.label}
                      value={form[field.id] ?? ""}
                      type="number"
                      onChange={this.handleChange(field.id)}
                      margin="normal"
                      variant="standard"
                    />
                  );
                case "string":
                  return (
                    <TextField
                      fullWidth
                      key={field.id}
                      id={field.id}
                      value={form[field.id] || ""}
                      label={field.label}
                      onChange={this.handleChange(field.id)}
                      margin="normal"
                      variant="standard"
                    />
                  );
                case "select":
                  return (
                    <AutoSelect
                      key={field.id}
                      id={field.id}
                      label={field.label}
                      value={form[field.id]}
                      onChange={this.handleChange(field.id)}
                      multi={false}
                      options={field.options}
                    />
                  );
                case "multi-select":
                  return (
                    <AutoSelect
                      key={field.id}
                      id={field.id}
                      label={field.label}
                      value={form[field.id]}
                      onChange={this.handleChange(field.id)}
                      multi
                      options={field.options}
                    />
                  );
                default:
                  return null;
              }
            })}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={this.handleSubmit}
            color="primary"
            disabled={this.checkFields()}
          >
            {editMode ? "Edit" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
}

export default Modal;

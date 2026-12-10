import React from "react";
import PropTypes from "prop-types";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Toolbar,
  Typography,
  Paper,
  Checkbox,
  IconButton,
  Tooltip
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import { lighten } from "@mui/material/styles";

function desc(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function stableSort(array, cmp) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = cmp(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis.map(el => el[0]);
}

function getSorting(order, orderBy) {
  return order === "desc"
    ? (a, b) => desc(a, b, orderBy)
    : (a, b) => -desc(a, b, orderBy);
}

class EnhancedTableHead extends React.Component {
  createSortHandler = property => event => {
    this.props.onRequestSort(event, property);
  };

  render() {
    const {
      onSelectAllClick,
      order,
      orderBy,
      numSelected,
      rowCount,
      rows
    } = this.props;

    return (
      <TableHead>
        <TableRow>
          <TableCell padding="checkbox">
            <Checkbox
              indeterminate={numSelected > 0 && numSelected < rowCount}
              checked={rowCount > 0 && numSelected === rowCount}
              onChange={onSelectAllClick}
            />
          </TableCell>
          {rows.map(row => (
            <TableCell
              key={row.id}
              align={row.numeric ? "right" : "left"}
              padding={row.disablePadding ? "none" : "normal"}
              sortDirection={orderBy === row.id ? order : false}
            >
              <Tooltip
                title="Sort"
                placement={row.numeric ? "bottom-end" : "bottom-start"}
                enterDelay={300}
              >
                <TableSortLabel
                  active={orderBy === row.id}
                  direction={order}
                  onClick={this.createSortHandler(row.id)}
                >
                  {row.label}
                </TableSortLabel>
              </Tooltip>
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
    );
  }
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.string.isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
  rows: PropTypes.array.isRequired
};

const EnhancedTableToolbar = ({
  numSelected,
  pageLabel,
  handleStartEditing,
  handleDeleteItems,
  handleStartAdding
}) => (
  <Toolbar
    sx={[
      { pr: 1 },
      numSelected > 0 &&
        (theme =>
          theme.palette.mode === "light"
            ? {
                color: theme.palette.secondary.main,
                backgroundColor: lighten(theme.palette.secondary.light, 0.85)
              }
            : {
                color: theme.palette.text.primary,
                backgroundColor: theme.palette.secondary.dark
              })
    ]}
  >
    <Box sx={{ flex: "0 0 auto" }}>
      {numSelected > 0 ? (
        <Typography color="inherit" variant="subtitle1">
          {numSelected} selected
        </Typography>
      ) : (
        <Typography variant="h6" id="tableTitle">
          {pageLabel}
        </Typography>
      )}
    </Box>
    <Box sx={{ flex: "1 1 90%" }} />
    <Box sx={{ color: "text.secondary" }}>
      {numSelected > 0 ? (
        <Box sx={{ display: "flex" }}>
          {numSelected === 1 && (
            <Tooltip title="Edit">
              <IconButton
                aria-label="Edit"
                onClick={() => handleStartEditing()}
              >
                <Edit />
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title="Delete">
            <IconButton
              aria-label="Delete"
              onClick={() => handleDeleteItems()}
            >
              <Delete />
            </IconButton>
          </Tooltip>
        </Box>
      ) : (
        <Tooltip title="Add">
          <IconButton aria-label="Add" onClick={() => handleStartAdding()}>
            <Add />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  </Toolbar>
);

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
  pageLabel: PropTypes.string,
  handleStartEditing: PropTypes.func,
  handleDeleteItems: PropTypes.func,
  handleStartAdding: PropTypes.func
};

class EnhancedTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      order: "asc",
      orderBy: props.orderBy,
      selected: [],
      data: props.data,
      page: 0,
      rowsPerPage: 5
    };
  }

  static getDerivedStateFromProps(props, state) {
    return props.data !== state.data
      ? { data: props.data, orderBy: props.orderBy }
      : null;
  }

  handleRequestSort = (_event, property) => {
    const orderBy = property;
    let order = "desc";

    if (this.state.orderBy === property && this.state.order === "desc") {
      order = "asc";
    }

    this.setState({ order, orderBy });
  };

  handleSelectAllClick = event => {
    if (event.target.checked) {
      this.setState(state => ({ selected: state.data.map(n => n.id) }));
      return;
    }
    this.setState({ selected: [] });
  };

  handleClick = (_event, id) => {
    const { selected } = this.state;
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }

    this.setState({ selected: newSelected });
  };

  handleChangePage = (_event, page) => {
    this.setState({ page });
  };

  handleChangeRowsPerPage = event => {
    this.setState({ rowsPerPage: parseInt(event.target.value, 10), page: 0 });
  };

  isSelected = id => this.state.selected.indexOf(id) !== -1;

  renderRow = item => {
    let row = [];
    for (let property = 2; property < Object.keys(item).length; property++)
      row.push(
        <TableCell key={property} align="right">
          {item[Object.keys(item)[property]]}
        </TableCell>
      );
    return row;
  };

  handleStartEditing = () => {
    this.props.handleStartEditing(this.state.selected);
    this.setState({ selected: [] });
  };

  handleDeleteItems = () => {
    this.props.handleDeleteItems(this.state.selected);
    this.setState({ selected: [] });
  };

  render() {
    const { label, rows, handleStartAdding } = this.props;
    const { data, order, orderBy, selected, rowsPerPage, page } = this.state;
    const emptyRows =
      rowsPerPage - Math.min(rowsPerPage, data.length - page * rowsPerPage);

    return (
      <Paper sx={{ width: "100%", mt: 3 }}>
        <EnhancedTableToolbar
          pageLabel={label}
          handleDeleteItems={this.handleDeleteItems}
          handleStartEditing={this.handleStartEditing}
          handleStartAdding={handleStartAdding}
          numSelected={selected.length}
        />
        <Box sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 1020 }} aria-labelledby="tableTitle">
            <EnhancedTableHead
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={this.handleSelectAllClick}
              onRequestSort={this.handleRequestSort}
              rowCount={data.length}
              rows={rows}
            />
            <TableBody>
              {stableSort(data, getSorting(order, orderBy))
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map(item => {
                  const isSelected = this.isSelected(item.id);
                  return (
                    <TableRow
                      hover
                      onClick={event => this.handleClick(event, item.id)}
                      role="checkbox"
                      aria-checked={isSelected}
                      tabIndex={-1}
                      key={item.id}
                      selected={isSelected}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox checked={isSelected} />
                      </TableCell>
                      <TableCell component="th" scope="row" padding="none">
                        {item[Object.keys(item)[1]]}
                      </TableCell>
                      {this.renderRow(item)}
                    </TableRow>
                  );
                })}
              {emptyRows > 0 && (
                <TableRow style={{ height: 49 * emptyRows }}>
                  <TableCell colSpan={rows.length + 1} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={data.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={this.handleChangePage}
          onRowsPerPageChange={this.handleChangeRowsPerPage}
        />
      </Paper>
    );
  }
}

export default EnhancedTable;

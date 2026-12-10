import React from "react";
import PropTypes from "prop-types";
import { AppBar, Box, Toolbar, Typography, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { alpha } from "@mui/material/styles";
import { SITE_NAME, DRAWER_WIDTH } from "../../consts";

const Header = ({ handleSearch, searchValue }) => (
  <AppBar
    position="fixed"
    sx={{
      width: `calc(100% - ${DRAWER_WIDTH}px)`,
      ml: `${DRAWER_WIDTH}px`
    }}
  >
    <Toolbar>
      <Typography variant="h6" color="inherit" noWrap>
        {SITE_NAME}
      </Typography>
      <Box sx={{ flexGrow: 1 }} />
      <Box
        sx={theme => ({
          position: "relative",
          borderRadius: theme.shape.borderRadius,
          backgroundColor: alpha(theme.palette.common.white, 0.15),
          "&:hover": {
            backgroundColor: alpha(theme.palette.common.white, 0.25)
          },
          ml: 0,
          width: "100%",
          [theme.breakpoints.up("sm")]: {
            ml: 1,
            width: "auto"
          }
        })}
      >
        <Box
          sx={{
            width: 72,
            height: "100%",
            position: "absolute",
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <SearchIcon />
        </Box>
        <InputBase
          placeholder="Search…"
          value={searchValue}
          onChange={handleSearch}
          sx={theme => ({
            color: "inherit",
            width: "100%",
            "& .MuiInputBase-input": {
              pt: 1,
              pr: 1,
              pb: 1,
              pl: 10,
              transition: theme.transitions.create("width"),
              width: "100%",
              [theme.breakpoints.up("sm")]: {
                width: 120,
                "&:focus": {
                  width: 200
                }
              }
            }
          })}
        />
      </Box>
    </Toolbar>
  </AppBar>
);

Header.propTypes = {
  handleSearch: PropTypes.func,
  searchValue: PropTypes.string
};

export default Header;

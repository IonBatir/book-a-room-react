import React from "react";
import PropTypes from "prop-types";
import {
  Drawer,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  Toolbar
} from "@mui/material";
import { DRAWER_WIDTH } from "../../consts";

const Menu = ({ pages, handleSelectPage }) => (
  <Drawer
    variant="permanent"
    anchor="left"
    sx={{
      width: DRAWER_WIDTH,
      flexShrink: 0,
      "& .MuiDrawer-paper": {
        width: DRAWER_WIDTH,
        boxSizing: "border-box"
      }
    }}
  >
    <Toolbar />
    <Divider />
    <List>
      {pages.map(page => {
        const Icon = page.icon;
        return (
          <ListItem disablePadding divider key={page.id}>
            <ListItemButton onClick={() => handleSelectPage(page.id)}>
              <ListItemIcon>
                <Icon />
              </ListItemIcon>
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  </Drawer>
);

Menu.propTypes = {
  pages: PropTypes.array.isRequired,
  handleSelectPage: PropTypes.func.isRequired
};

export default Menu;

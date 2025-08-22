import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Grid, List } from "@mui/material";
import { fetchRoles, selectAllRoles } from "../../services/rolesSlice";
import { ReactComponent as BurgerIcon } from "../../assets/icons/burger.svg";
import { ReactComponent as StarIcon } from "../../assets/icons/star.svg";
import "./Roles.css";
import { Controls } from "../../components/controls/Controls";
import { RoleCard } from "./components/RoleCard";
import { SearchAndSortRoleToolbar } from "./components/SearchAndSortRoleToolbar";
import { useModal } from "../../hooks/useModal";
import { RoleCreateModal } from "./components/RoleCreateModal";
import "../../components/layout/Layout.css";

export const Roles = () => {
  const navigate = useNavigate();
  const [openModal, toggleModal] = useModal();
  const dispatch = useDispatch();
  const roles = useSelector(selectAllRoles);

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  const handleNavigateToUsersPage = () => {
    navigate(`/users`);
  };

  const iconStar = <StarIcon className="icon-role active" />;

  return (
    <div className="component-container">
      <div className="header-toolbar">
        <Grid direction="row" container>
          <Grid item xs={9} sm={9} lg={9}>
            <div className="header-title">Роли</div>
          </Grid>
          <Grid
            item
            xs={3}
            sm={3}
            lg={3}
            container
            direction="row"
            spacing={2}
            justifyContent="flex-end"
          >
            <Grid item>
              <Controls.Button
                startIcon={<BurgerIcon />}
                className="m-0"
                style={{
                  backgroundColor: "#FFF",
                  color: "#2D2926",
                  border: "none",
                }}
                onClick={handleNavigateToUsersPage}
              >
                Участники
              </Controls.Button>
            </Grid>
            <Grid item>
              <Controls.Button
                startIcon={iconStar}
                className="m-0"
                style={{
                  backgroundColor: "#2D2926",
                  color: "#FFF",
                  border: "none",
                }}
              >
                Роли
              </Controls.Button>
            </Grid>
          </Grid>
        </Grid>
        <SearchAndSortRoleToolbar />
      </div>
      <List>
        {roles.map((role) => (
          <RoleCard
            key={role.id}
            role={role}
            // openModal={handleModalOpen}
            toggleModal={toggleModal}
            // open={openModal}
          />
        ))}
      </List>
      {openModal && <RoleCreateModal roles={roles} toggleModal={toggleModal} />}
      <Controls.RoundButton onClick={toggleModal} />
    </div>
  );
};

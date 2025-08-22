import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Grid } from "@mui/material";
import { fetchUsers, selectAllUsers } from "../../services/usersSlice";
import { UserCard } from "./components/UserCard";
import "./Users.css";
import { ReactComponent as BurgerIcon } from "../../assets/icons/burger.svg";
import { ReactComponent as StarIcon } from "../../assets/icons/star.svg";
import { SearchAndSortUserToolbar } from "./components/SearchAndSortUserToolbar";
import { useModal } from "../../hooks/useModal";
import { fetchProjects, selectAllProjects } from "../../services/projectsSlice";
import { Controls } from "../../components/controls/Controls";
import { fetchRoles, selectAllRoles } from "../../services/rolesSlice";
import MembersModal from "../../components/Modals/MembersModal/index.tsx";
import "../../components/layout/Layout.css";

export const Users = () => {
  const [openModal, toggleModal] = useModal();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const projects = useSelector(selectAllProjects);
  const roles = useSelector(selectAllRoles);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchRoles());
    dispatch(fetchProjects());
  }, [dispatch]);

  const handleNavigateToRolesPage = () => {
    navigate(`/roles`);
  };

  const iconBurger = <BurgerIcon className="icon-role active" />;

  return (
    <div className="component-container">
      <div className="header-toolbar">
        <Grid direction="row" container>
          <Grid item xs={9} sm={9} lg={9}>
            <div className="header-title">Участники</div>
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
                startIcon={iconBurger}
                className="m-0"
                style={{
                  backgroundColor: "#2D2926",
                  color: "#FFF",
                  border: "none",
                }}
              >
                Участники
              </Controls.Button>
            </Grid>
            <Grid item>
              <Controls.Button
                startIcon={<StarIcon />}
                className="m-0"
                style={{
                  backgroundColor: "#FFF",
                  color: "#2D2926",
                  border: "none",
                }}
                onClick={handleNavigateToRolesPage}
              >
                Роли
              </Controls.Button>
            </Grid>
          </Grid>
        </Grid>
        <SearchAndSortUserToolbar />
      </div>
      <div className="user-cards-container">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
      {openModal && (
        <MembersModal
          projects={projects}
          roles={roles}
          toggleModal={toggleModal}
        />
      )}
      <Controls.RoundButton onClick={toggleModal} />
    </div>
  );
};

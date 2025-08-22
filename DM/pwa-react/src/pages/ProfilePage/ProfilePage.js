import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectCurrentUser } from "../../services/authSlice";
import { Controls } from "../../components/controls/Controls";
import ProfileForm from "./components/ProfileForm";
import "../../components/layout/Layout.css";
import { ReactComponent as EditIcon } from "../../assets/icons/edit.svg";

const buttonStyle = {
  width: "200px",
  backgroundColor: "#D1DC00",
  color: "#FFF",
  border: "none",
};

export const ProfilePage = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector(selectCurrentUser);

  const handleLogout = () => {
    dispatch(logout());
    navigate(`/login`);
  };

  const handlEditMode = () => {
    setIsEditMode((prev) => !prev);
  };

  return (
    <div className="component-container">
      <div className="header-toolbar-profile">
        <div className="header-title">Профиль</div>
        <Controls.Button
          className="header-edit-Icon"
          variant="outlined"
          onClick={handlEditMode}
          style={{ border: "none" }}
        >
          <EditIcon /> <div style={{ paddingLeft: 5 }}>Редактировать</div>
        </Controls.Button>
      </div>
      <ProfileForm
        userId={currentUser.id}
        isEditMode={isEditMode}
        handlEditMode={handlEditMode}
      />
      <Controls.Button
        className="ml-0 mt-3"
        size="large"
        style={buttonStyle}
        onClick={handleLogout}
      >
        Выйти
      </Controls.Button>
    </div>
  );
};

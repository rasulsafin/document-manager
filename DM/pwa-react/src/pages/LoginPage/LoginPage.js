import React, { useState } from "react";
import {Link} from "react-router-dom";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { Controls } from "../../components/controls/Controls";
import { login } from "../../services/authSlice";
import "./LoginPage.css";


export const LoginPage = () => {
  const [user, setUser] = useState("");
  const [pwd, setPwd] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(login({ user, pwd })).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="Auth-form-container">
      <form className="Auth-form" onSubmit={handleSubmit}>
        <div className="Auth-form-content">
          <h3 className="Auth-form-title">Вход</h3>
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label>Login/Email</label>
          <Controls.Input
            placeholder="Login/Email"
            onChange={(e) => setUser(e.target.value)}
            value={user}
            required
          />
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label>Пароль</label>
          <Controls.Input
            type="password"
            placeholder="Пароль"
            onChange={(e) => setPwd(e.target.value)}
            value={pwd}
            required
          />
          <div className="d-grid gap-2 mt-3">
            <Controls.Button className="mt-1" variant="contained" type="submit">
              Войти
            </Controls.Button>
          </div>
          <p className="forgot-password text-right mt-2">
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <Link to="/reset-password">Забыли пароль?</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

import React from "react";
import "./Login.scss";

import { NavLink } from "react-router-dom";

import TextInput from "../../components/ui/TextInput/TextInput";
import Button from "../../components/ui/Button/Button.jsx";

import { useIcon, ICONS } from "../../hooks/useIcon.jsx";
import { BUTTON_PROPS } from "../../hooks/useNameMap.jsx";

function Login() {
  return (
    <div className="login">
      <div className="login-box">
        <div className="header">
          <h1>Login</h1>
          <p>Login to your Bosphorus account.</p>
        </div>

        <div className="inputs">
          <div className="input">
            <p>Email</p>
            <TextInput
              type="email"
              placeholder="Enter your email"
              icon={useIcon(ICONS.EMAIL)}
            />
          </div>
          <div className="input">
            <p>Password</p>
            <TextInput
              type="password"
              placeholder="Enter your password"
              icon={useIcon(ICONS.PASSWORD)}
            />
          </div>
        </div>

        <div className="buttons">
          <Button
            variant={BUTTON_PROPS.VARIANT.PRIMARY}
            type={BUTTON_PROPS.TYPE.TEXT}
            text="Login"
          />
          <p>Forgot password? <NavLink to='/'><b>Click Here</b></NavLink></p>
        </div>
      </div>
    </div>
  );
}

export default Login;

import React from "react";

import Tag from "../../components/ui/Tag/Tag";
import StatusTag from "../../components/ui/StatusTag/StatusTag";
import TimeTag from "../../components/ui/TimeTag/TimeTag";

import TextInput from "../../components/ui/TextInput/TextInput";
import Button from "../../components/ui/Button/Button.jsx";

import { FaSearch, FaEnvelope, FaLock } from "react-icons/fa";

function Home() {
  return (
    <div>
      <div style={{ width: "256px", margin: "0 auto" }}>
        <label>
          <TextInput
            type="search"
            placeholder="Search..."
            icon={<FaSearch />}
          />
        </label>
        <br />
        <br />
        <label>
          <TextInput
            type="email"
            placeholder="Enter your email"
            icon={<FaEnvelope />}
          />
        </label>
        <br />
        <br />
        <label>
          <TextInput
            type="password"
            placeholder="Enter your password"
            icon={<FaLock />}
          />
        </label>
        <br />
        <br />
        <label>
          <TextInput type="name" placeholder="Enter your name here" />
        </label>
        <br />
        <br />
        <label>
          <Button />
        </label>
      </div>
    </div>
  );
}

export default Home;

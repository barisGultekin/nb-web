import React from "react";

import Tag from "../../components/ui/Tag/Tag";
import StatusTag from "../../components/ui/StatusTag/StatusTag";
import TimeTag from "../../components/ui/TimeTag/TimeTag";

import TextInput from "../../components/ui/TextInput/TextInput";
import Button from "../../components/ui/Button/Button.jsx";

import { useIcon, ICONS } from "../../hooks/useIcon.jsx";

import { BUTTON_PROPS } from "../../hooks/useNameMap.jsx";
import Footer from "../../components/Footer/Footer.jsx";

function Home() {
    return (
        <div>
            <div style={{ width: "256px", margin: "0 auto" }}>
                <label>
                    <TextInput
                        type="search"
                        placeholder="Search..."
                        icon={useIcon(ICONS.SEARCH)}
                    />
                </label>
                <br />
                <br />
                <label>
                    <TextInput
                        type="email"
                        placeholder="Enter your email"
                        icon={useIcon(ICONS.EMAIL)}
                    />
                </label>
                <br />
                <br />
                <label>
                    <TextInput
                        type="password"
                        placeholder="Enter your password"
                        icon={useIcon(ICONS.PASSWORD)}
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
                    <Button
                        variant={BUTTON_PROPS.VARIANT.SECONDARY}
                        type={BUTTON_PROPS.TYPE.ICON_TEXT}
                    />
                </label>
            </div>
            <Footer />
        </div>
    );
}

export default Home;

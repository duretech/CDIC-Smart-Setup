
import React, { useState, useEffect } from 'react';
import { Card, Nav, Navbar, Button, Form, Tooltip, Dropdown } from 'react-bootstrap';
import { useHistory } from "react-router-dom";
//redux
import { useSelector, useDispatch } from 'react-redux';
import imgurl from '../assets/images/imgUrl';
import API from "../util";
import { apiUrl } from "../util/urls";

import Sibebar from '../component/Sidebar';
import swal from "sweetalert";
import axios from "axios";

import { setLoader, setUserTemplate } from '../redux/actions/userAction'
import i18n from "../i18n";
import useCaseInsensitiveTranslation from '../hooks/useCaseInsensitiveTranslation';

const MyProfile = () => {
    const { t } = useCaseInsensitiveTranslation();
    const history = useHistory();
    const storeState = useSelector((state) => state)
    const userTemplate = useSelector((state) => state.programDetails.userTemplate)
    const dispatch = useDispatch();
    const userStoreState = useSelector((state) => state.user)
    const [selectedLanguage, setSelectedLanguage] = useState(
        localStorage.getItem("locale") || "en"
    );

    const handleLanguageChange = (language) => {
        setSelectedLanguage(language);
        localStorage.setItem("locale", language);
        i18n.changeLanguage(language);
    };

    const logoutClickHandler = () => {
        sessionStorage.clear()
        history.push('/')
    }
    console.log(userStoreState.userDetails)
    const [count, setCount] = useState();;
    return (
        <>
            <Sibebar open={true} />
            <div className="contentapp">
                <Navbar expand="lg">
                    <button type="button" id="sidebarCollapse" className="btn btn-info hammenu"><i data-v-c3854e32="" className="fas fa-bars"></i></button>
                    <Navbar.Brand className="navTitle" href="#home"></Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ml-auto">
                            <img className="avatar mr-2" src={imgurl.avatar.default} />
                            <div>
                                <span className="name">{userStoreState.userDetails.name}</span><br></br>
                                <span>{userStoreState.userDetails.email}</span>
                            </div>
                            <Dropdown className="language-dropdown">
                                <Dropdown.Toggle
                                    variant="link"
                                    id="language-dropdown"
                                    className="language-toggle btn-sign"
                                >
                                    <i className="fas fa-language fa-2x"></i>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="right">
                                    <Dropdown.Item
                                        active={selectedLanguage === "en"}
                                        onClick={() => handleLanguageChange("en")}
                                    >
                                        {t("English")}
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        active={selectedLanguage === "hi"}
                                        onClick={() => handleLanguageChange("hi")}
                                    >
                                        {t("Hindi")}
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        active={selectedLanguage === "ar"}
                                        onClick={() => handleLanguageChange("ar")}
                                    >
                                        {t("Arabic")}
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        active={selectedLanguage === "zh"}
                                        onClick={() => handleLanguageChange("zh")}
                                    >
                                        {t("Chinese")}
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        active={selectedLanguage === "es"}
                                        onClick={() => handleLanguageChange("es")}
                                    >
                                        {t("Spanish")}
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        active={selectedLanguage === "fr"}
                                        onClick={() => handleLanguageChange("fr")}
                                    >
                                        {t("French")}
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        active={selectedLanguage === "ru"}
                                        onClick={() => handleLanguageChange("ru")}
                                    >
                                        {t("Russian")}
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                            <button className="btn btn-sign" onClick={logoutClickHandler}><i className="fas fa-sign-out-alt fa-2x pull-right"></i></button>

                        </Nav>

                    </Navbar.Collapse>
                </Navbar>
                <div className="smart-setup-wrapper" style={{ height: "calc(100vh - 60px)" }}>
                    <div className="row">
                        <div className="col-12">
                            <div className="form-wizard ">
                                <Card>
                                    {/* <Card.Header className="cardBlueHeader" as="h5">My Clients</Card.Header> */}
                                    <Card.Body className="odkDiv" >
                                        <div className="card choose-template-top-form">

                                            <div className="card-body">

                                                <h4 className="text-center mb-2"> {t("User Profile")}</h4>
                                                <div className="container">
                                                    <div className="row mt-5">
                                                        <div className="col">
                                                            <div className="card-content text-center">
                                                                <i className="fas fa-user" style={{"font-size": "135px"}}></i>
                                                                <h5 className="mt-2">{t("Username")}: {userStoreState.userDetails.username}</h5>
                                                            </div>
                                                        </div>
                                                        <div className="col">
                                                            <div className="card-content">
                                                                <form className="">
                                                                    <div id="input-group-2" role="group" className="form-group">
                                                                        <label id="input-group-2__BV_label_" for="input-2" className="d-flex">{t("First Name")}</label>
                                                                        <div className="bv-no-focus-ring">
                                                                            <input type="text" disabled="disabled" value={userStoreState.userDetails.firstName} className="form-control" id="__BVID__156"/>
                                                                        </div>
                                                                    </div>
                                                                    <div id="input-group-2" role="group" className="form-group">
                                                                        <label id="input-group-2__BV_label_" for="input-2" className="d-flex">{t("Last Name")}</label>
                                                                        <div className="bv-no-focus-ring">
                                                                            <input type="text" disabled="disabled" value={userStoreState.userDetails.surname} className="form-control" id="__BVID__158" />
                                                                        </div>
                                                                    </div>
                                                                    <div id="input-group-2" role="group" className="form-group">
                                                                        <label id="input-group-2__BV_label_" for="input-2" className="d-flex">{t("Email")}</label>
                                                                        <div className="bv-no-focus-ring">
                                                                        <input type="text" disabled="disabled" value={userStoreState.userDetails.email} className="form-control" id="__BVID__160" />
                                                                        </div>
                                                                    </div>
                                                                </form>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </Card.Body>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer">
                <div className="row">
                    <div className="col-6">
                        <p className="footext">{t("Powered by")}  <img className="fooimg" src={imgurl.durelogo.default} /></p>  </div>
                    <div className="col-6">
                        <div className="widthMaxContent ml-auto pt-2">
                            <p className="footextcopy">{t("Copyright")} © 2020. {t("All rights reserved")}</p></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MyProfile;
import React, { useState, useEffect, useRef } from "react";
import { Button, Form, Modal, Container, Row, Image, Col } from 'react-bootstrap';
import { ErrorMessage, Field, useField, Formik, Form as FForm } from 'formik';
import * as Yup from 'yup';
import Select, { components } from 'react-select';
//redux
import { useSelector, useDispatch } from 'react-redux';
import { setActiveTab, setUserTemplate } from '../../redux/actions/userAction'
import { setProgramDetails } from '../../redux/actions/createProgramAction'
import toast, { Toaster } from 'react-hot-toast';
import TextError from '../../component/ErrorText';
import imgurl from '../../assets/images/imgUrl';
import { appicons, images } from '../../util/logos'
import useCaseInsensitiveTranslation from "../../hooks/useCaseInsensitiveTranslation";

import _ from "lodash";

const ProgramDetails = () => {
    const { t, i18n } = useCaseInsensitiveTranslation();
    const store = useSelector((state) => state)
    const dispatch = useDispatch()
    const formRef = useRef(null);
    const htmlFormRef = useRef(null);
    const userTemplate = useSelector((state) => state.programDetails.userTemplate)
    const [showModal, setShowModal] = useState(false);
    const [selectedLogo, setSelectedLogo] = useState(null);
    const [languagesOptions, setLanguagesOptions] = useState([]);
    const [countyList, setCountyList] = useState([]);
    const [selectedCountyList, setSelectedCountyList] = useState([]);
    const [selectedLanguages, setSelectedLanguages] = useState(userTemplate.selectedlanguage);
    const [defaultLanguage, setDefaultLanguage] = useState({});
    const [attributesArray, setAttributesArray] = useState(userTemplate.attributesArray);
    const [flagEnabledValue, setFlagEnabledValue] = useState(attributesArray?.find(attr => attr.name === 'flagEnabled')?.value == "true");
    const [mfaEnabled, setMfaEnabled] = useState(userTemplate?.mfaFlag === true);
    const [initialFormData, setInitialFormData] = useState({})
    const [defaultLocalValue, setDefaultLocalValue] = useState(attributesArray?.find(attr => attr.name === 'defaultLocal')?.value || '')
    useEffect(() => {
        setMfaEnabled(userTemplate?.mfaFlag === true);
    }, [userTemplate?.mfaFlag]);

    useEffect(() => {
        console.log(store,"check store")
        if (store.user.isEdit) {
            // setSelectedCountyList
            setSelectedLanguages(userTemplate.selectedlanguage)
            if (userTemplate && userTemplate.logo) {
                setSelectedLogo(userTemplate.logo.split('/').pop())
            }
        } else {
            setSelectedLanguages(userTemplate.selectedlanguage)
        }
        setLanguagesOptions(store.countries.languagesList && store.countries.languagesList.map(({ locale, name }) => ({ value: locale, label: name })));
        // setCountyList(store.countries.countryList && store.countries.countryList.map(({ locale, name }) => ({ value: name, label: name })))
    }, [store])
    const ProgramDetailsSchema = Yup.object().shape({
        programname: Yup.string().required(() => t('Program name is required')),
        appname: Yup.string().required(() => t('App name is required')),
        description: Yup.string(),
        disclaimer: Yup.string(),
        languages: Yup.array().nullable(),
        country: Yup.string().required(() => t('Country is required')),
    });

    useEffect(() => {
        if (formRef.current?.errors && Object.keys(formRef.current.errors).length) {
            formRef.current.validateForm();
        }
    }, [i18n.language]);
    const handleClose = () => setShowModal(false);
    const handleImgeSelection = (imagename) => {
        setSelectedLogo(imagename)
        setShowModal(false)
        toast.success(t('New App Icon Selected')+'!',
            {
                style: {
                    border: '1px solid #44546A',
                    padding: '16px',
                },
            }
        )
    }
    const onLangChange = (selectedOption) => {
        setDefaultLocalValue(selectedOption.value)
        if (formRef?.current) {
            formRef.current.setFieldValue('defaultLang', selectedOption?.value || '');
        }
        const index = attributesArray.findIndex(item => item.name === 'defaultLocal');
        if (index !== -1) {
            const updatedArray =  _.cloneDeep(attributesArray);
            updatedArray[index] = { ...updatedArray[index], value: selectedOption.value };
            setAttributesArray(updatedArray)
        }
    }; 
    // const defaultLocalValue = attributesArray?.find(attr => attr.name === 'defaultLocal')?.value || '';

    const onChange = selectedOption => {
        setSelectedLanguages(selectedOption)
        setDefaultLocalValue("")
    };
    const onCountryChange = (e) => {
        formRef.current.values.country = e.target.value
        setSelectedCountyList(e.target.value)
    };

    // Country Dropdown
    const countryOptions = store.countries.countryList.length > 0
        ? _.sortBy(store.countries.countryList, ['name']).map((country) => ({
            value: country.name,
            label: country.name,
        }))
        : [];

    const countryOptionHandleChange = (selectedOption) => {
        onCountryChange({ target: { value: selectedOption?.value || '' } });
        if (formRef?.current) {
            formRef.current.setFieldValue('country', selectedOption?.value || '');
        }
    };

    const translateOptions = (options) =>
        (options || []).map((option) => ({
            ...option,
            label: t(option.label)
        }));

    const requiredFieldMessage = t("Please fill out this field");

    const applyRequiredMessages = () => {
        const formEl = htmlFormRef.current;
        if (!formEl) return;
        formEl.querySelectorAll("input[required]").forEach((input) => {
            input.setCustomValidity(input.value ? "" : requiredFieldMessage);
        });
    };

    useEffect(() => {
        const formEl = htmlFormRef.current;
        if (!formEl) return;

        const onInvalid = (event) => {
            if (!event.target || !event.target.setCustomValidity) return;
            event.target.setCustomValidity("");
            if (!event.target.validity.valid) {
                event.target.setCustomValidity(requiredFieldMessage);
            }
        };
        const clearValidity = (event) => {
            if (event.target && event.target.setCustomValidity) {
                event.target.setCustomValidity("");
            }
        };

        formEl.addEventListener("invalid", onInvalid, true);
        formEl.addEventListener("input", clearValidity, true);
        formEl.addEventListener("change", clearValidity, true);

        return () => {
            formEl.removeEventListener("invalid", onInvalid, true);
            formEl.removeEventListener("input", clearValidity, true);
            formEl.removeEventListener("change", clearValidity, true);
        };
    }, [requiredFieldMessage]);

    const TranslatedRequiredInput = (props) => (
        <components.Input
            {...props}
            title={requiredFieldMessage}
            onInvalid={(e) => {
                e.target.setCustomValidity(requiredFieldMessage);
            }}
            onInput={(e) => {
                e.target.setCustomValidity("");
                if (props.onInput) {
                    props.onInput(e);
                }
            }}
        />
    );
    return (
        <>
            <Toaster
                position="bottom-right"
                reverseOrder={false}
            />
            <Formik
                innerRef={formRef}
                enableReinitialize
                initialValues={{
                    programname: userTemplate.name,
                    appname: userTemplate.appname,
                    description: userTemplate.description == 'null' ? "" : userTemplate.description,
                    disclaimer: userTemplate.disclaimer == 'null' ? "" : userTemplate.disclaimer,
                    languages: userTemplate.selectedlanguage,
                    country: store.user.isEdit ? store?.programDetails?.userTemplate?.countries[0] : (store?.programDetails?.details?.country ? store.programDetails.details.country : "")
                }}
                validationSchema={ProgramDetailsSchema}
                onSubmit={values => {
                    userTemplate.name = values.programname
                    userTemplate.appname = values.appname
                    userTemplate.description = values.description
                    userTemplate.disclaimer = values.disclaimer
                    userTemplate.selectedlanguage = selectedLanguages
                    userTemplate.attributesArray = attributesArray
                    userTemplate.countries = [values.country]
                    let selectedCountry = store.countries.countryList.filter(country => { if (country.name == values.country) return country.code })
                    userTemplate.countrycode = selectedCountry[0].code
                    // selectedCountyList.map((country,idx) => { return country.value})
                    userTemplate.logo = selectedLogo ? ('assets/img/appIcon/' + selectedLogo) : userTemplate.logo
                    userTemplate.mfaFlag = mfaEnabled === true
                    dispatch(setUserTemplate(userTemplate))
                    dispatch(setActiveTab('step2'))
                    values['languages'] = selectedLanguages;
                    dispatch(setProgramDetails(values))
                }}
            >
                {({ errors, touched }) => (
                    <FForm className="proform" ref={htmlFormRef}>
                        <div className="textbtns mr-3">
                            {/* <span><Button className="testbtn" >Test TBI Generic</Button></span> */}
                            <span><Button type="submit" className="nextbtn ml-2" onClick={applyRequiredMessages}>{t("Next")}</Button></span>
                        </div>
                        <div className="programTitle mb-4"><h6>{t("Program Details")}</h6></div>
                        <div className="row">
                            <div className="col-6">
                                <Form.Group controlId="formProgramName">
                                    <Field name='programname'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">* {t("Program Name")}</Form.Label>
                                                    <input
                                                        type='text'
                                                        className='form-control'
                                                        placeholder={t("Prevent TB")}
                                                        {...field}
                                                    />
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="programname"
                                    />
                                </Form.Group>
                            </div>
                            <div className="col-6">
                                <Form.Group controlId="formAppName">
                                    <Field name='appname'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">* {t("App Name")}</Form.Label>
                                                    <input
                                                        type='text'
                                                        className='form-control'
                                                        placeholder={t("Prevent TB")}
                                                        {...field}
                                                    />
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="appname"
                                    />
                                </Form.Group>
                            </div>
                            {/* <div className="col-6">
                                <Form.Group controlId="formProgramDesc">
                                    <Field name='description'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">Program Description</Form.Label>
                                                    <textarea
                                                        rows={4}
                                                        className='form-control'
                                                        {...field}
                                                    />
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="description"
                                    />
                                </Form.Group>
                            </div>
                            <div className="col-6">
                                <Form.Group controlId="formDisclaimer">
                                    <Field name='disclaimer'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">Standard Disclaimer, if any</Form.Label>
                                                    <textarea
                                                        rows={4}
                                                        className='form-control'
                                                        {...field}
                                                    />
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="disclaimer"
                                    />
                                </Form.Group>
                            </div> */}
                            <div className="col-6">
                                <Form.Group controlId="formSelectLanguages">
                                    <Field name='languages'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">* {t("Select Languages")}</Form.Label>
                                                    <Select
                                                        menuPortalTarget={document.body}
                                                        menuPosition={'fixed'}
                                                        className="basic-multi-select"
                                                        classNamePrefix="select"
                                                        isMulti
                                                        required={true}
                                                        placeholder={t("Select...")}
                                                        title={t("Please fill out this field")}
                                                        options={translateOptions(languagesOptions)}
                                                        value={translateOptions(selectedLanguages)}
                                                        components={{ Input: TranslatedRequiredInput }}
                                                        // {userTemplate.selectedlanguage}
                                                        //isClearable={true}
                                                        //isSearchable={true}
                                                        onChange={onChange}
                                                    />
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="languages"
                                    />
                                </Form.Group>
                            </div>
                            <div className="col-6">
                                <Form.Group controlId="formSelectCountry">
                                    <Field name='country'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">* {t("Select Country")}</Form.Label>
                                                    <Select
                                                        menuPortalTarget={document.body}
                                                        menuPosition={'fixed'}
                                                        required={true}
                                                        placeholder={t("Select...")}
                                                        title={t("Please fill out this field")}
                                                        options={translateOptions(countryOptions)}
                                                        value={translateOptions(countryOptions).find(option => option.value === formRef?.current?.values?.country)}
                                                        components={{ Input: TranslatedRequiredInput }}
                                                        onChange={countryOptionHandleChange}
                                                        isDisabled={store.user.isEdit}
                                                    />
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="country"
                                    />

                                </Form.Group>
                            </div>
                            <div className="col-6">
                                <Form.Group controlId="formSelectLanguages">
                                    <Field name='defaultLang'>
                                        {({ field, meta }) => {
                                            return (
                                                <>
                                                    <Form.Label className="label">* {t("Select Default Language")}</Form.Label>
                                                    {<Select
                                                    {...field}
                                                        menuPortalTarget={document.body}
                                                        menuPosition={'fixed'}
                                                        className="basic-multi-select"
                                                        classNamePrefix="select"
                                                        required={true}
                                                        placeholder={t("Select...")}
                                                        title={t("Please fill out this field")}
                                                        maxMenuHeight={110}
                                                        options={translateOptions(selectedLanguages ? selectedLanguages : languagesOptions)}
                                                        value={selectedLanguages && defaultLocalValue ? translateOptions(selectedLanguages).find(option => option.value === defaultLocalValue) : ""}
                                                        components={{ Input: TranslatedRequiredInput }}
                                                        // defaultValue={store.user.isEdit ? userTemplate.selectedlanguage : selectedLanguages}
                                                        // {userTemplate.selectedlanguage}
                                                        // isClearable={formRef.current.languages ? true : false}
                                                        //isSearchable={true}
                                                        onChange={onLangChange}
                                                    />}
                                                </>
                                            )
                                        }}
                                    </Field>
                                    <ErrorMessage
                                        component={TextError}
                                        name="languages"
                                    />
                                </Form.Group>
                            </div>

                            <div className="col-12 col-md-6">
                                <div className="program-switch-pair">
                                    <div className="form-group program-switch-item">
                                        <div className="label form-label margin-bottom-5">{t("Display Flag on Navbar")}</div>
                                        <label className="basic-multi-select css-b62m3t-container switch">
                                            <input
                                                value={flagEnabledValue}
                                                checked={flagEnabledValue}
                                                onClick={() => {
                                                    setFlagEnabledValue((prev) => !prev)
                                                    const index = attributesArray.findIndex(item => item.name === 'flagEnabled');
                                                    if (index !== -1) {
                                                        const updatedArray = [...attributesArray];
                                                        updatedArray[index] = { ...updatedArray[index], value: flagEnabledValue ? "false" : "true" };
                                                        setAttributesArray(updatedArray)
                                                    }
                                                }}
                                                className="big-checkbox"
                                                type="radio"
                                            />
                                            <span className="slider round"></span>
                                        </label>
                                    </div>
                                    <div className="form-group program-switch-item">
                                        <div className="label form-label margin-bottom-5">{t("Enabled MFA")}</div>
                                        <label className="basic-multi-select css-b62m3t-container switch">
                                            <input
                                                value={mfaEnabled}
                                                checked={mfaEnabled}
                                                onClick={() => setMfaEnabled((prev) => !prev)}
                                                className="big-checkbox"
                                                type="radio"
                                            />
                                            <span className="slider round"></span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="col-6">
                                <div className="row">
                                    <div className="col-4">Select Application Icon</div>
                                    <div className="col-5">
                                        <img className="pgmico mr-2" src={selectedLogo == null ? imgurl.pgmico.default : images[selectedLogo].default} />
                                        <i style={{ cursor: 'pointer' }} className="far fa-images"></i>
                                        <span style={{ cursor: 'pointer' }} onClick={() => setShowModal(true)}>Update Icon</span>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                        <div className="textbtns mr-3 mb-4">
                            {/* <span><Button className="testbtn" >Test TBI Generic</Button></span> */}
                            <span><Button type="submit" className="nextbtn ml-2" onClick={applyRequiredMessages}>{t("Next")}</Button></span>
                        </div>
                    </FForm>
                )}
            </Formik>

            <Modal show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{t("Choose Logo")}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Row>
                            {
                                appicons.length > 0 && appicons.map((image, idx) => {
                                    const currentLogo = selectedLogo == null ? imgurl.pgmico.default : images[selectedLogo].default;
                                    const isSelected = currentLogo === images[image]?.default;
                                    return (
                                        <Col
                                            key={idx}
                                            xs={6}
                                            md={2}
                                            className={`mb-3 ${isSelected ? 'highlight' : ''}`}
                                        >
                                            <Image
                                                style={{ cursor: 'pointer' }}
                                                src={images[image]?.default}
                                                rounded
                                                thumbnail
                                                onClick={() => handleImgeSelection(image)}
                                            />
                                        </Col>
                                    );
                                })
                            }
                        </Row>
                    </Container>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="danger" onClick={handleClose}>
                        {t("Cancel")}
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default ProgramDetails;
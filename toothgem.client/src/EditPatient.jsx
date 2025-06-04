/* eslint-disable react-hooks/rules-of-hooks */
import React from 'react';
import { Button, Form, Input, Layout } from 'antd';
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from 'react';

// eslint-disable-next-line react/prop-types
function EditPatient() {

    const navigateTo = useNavigate();
    const [adresId, setAdresId] = useState(null);
    const [form] = Form.useForm();

    useEffect(() => {
        getPatient();
    }, [form]);

    const { id } = useParams(); 

    async function getPatient() {
        var url = `https://localhost:7098/api/pacjent/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            form.setFieldsValue(data);
            setAdresId(data.adres.id);
        }
    }

    async function onFinish(values) {
        var url = `https://localhost:7098/adres/${adresId}`.concat("?ulica=", values["adres"]["ulica"], "&nrDomu=", values["adres"]["nrDomu"], "&nrMieszkania=", values["adres"]["nrMieszkania"], "&miejscowosc=", values["adres"]["miejscowosc"]);
        console.log(url)
        var response = await fetch(url, {
            method: 'PUT',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });
        if (response.ok) {
            const adres = await response.json()
            console.log(adres)
            response = await fetch(`https://localhost:7098/api/pacjent/${id}`, {
                method: 'PUT',
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    "email": values["email"],
                    "haslo": "1",
                    "imie": values["imie"],
                    "nazwisko": values["nazwisko"],
                    "pesel": values["pesel"],
                    "telefon": values["telefon"],
                    "adresId": adres["id"]
                })
            });

            if (response.ok) {
                const pacjent = await response.json()
                console.log(pacjent)
                console.log('tutaj')
                navigateTo("/pacjenci/" + pacjent["id"]);
            } else {
                console.log("Patient connot be updated.")
            }

        } else {

            console.log("Adress connot be updated.")
        }

    };


    return  (
        <Layout style={{ alignItems: "center" }}>
            <Form
                form={form}
                name="basic"
                labelCol={{
                    span: 8,
                }}
                wrapperCol={{
                    span: 16,
                }}
                style={{
                    width: 600,
                    marginTop: "100px",
                    position: "center",

                }}

                autoComplete="on"
                onFinish={onFinish}
            >
                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        {
                            required: true,
                            message: 'Poprawny adres Email jest wymagany!',
                            type: 'email',
                            max: 50
                        },
                    ]}
                    
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Imie"
                    name="imie"
                    rules={[
                        {
                            required: true,
                            message: 'Imie jest wymagane!',
                            max: 25,
                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Nazwisko"
                    name="nazwisko"
                    rules={[
                        {
                            required: true,
                            message: 'Nazwisko jest wymagane!',
                            max: 25,

                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Telefon"
                    name="telefon"
                    rules={[
                        {
                            required: true,
                            message: '9 cyfrowy numer telefonu jest wymagany!',
                            pattern: new RegExp(/^(?:\d{9})$/),

                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Ulica"
                    name={["adres", "ulica"]}
                    rules={[
                        {
                            required: true,
                            message: 'Podaj nazwe ulicy.',
                            max: 30
                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Nr Domu"
                    name={["adres", "nrDomu"]}
                    rules={[
                        {
                            required: true,
                            message: 'Podaj numer budynku.',


                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Nr Mieszkania"
                    name={["adres", "nrMieszkania"] }
                    rules={[
                        {
                            required: false,
                            message: 'Podaj numer mieszkania.',
                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Miejscowosc"
                    name={["adres", "miejscowosc"]}
                    rules={[
                        {
                            required: true,
                            message: 'Podaj miejsowosc.',
                            max: 35
                        },
                    ]}
                >
                    <Input />
                </Form.Item>



                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Zatwierdź
                    </Button>
                </Form.Item>
            </Form>
        </Layout>
    );
    
}

export default EditPatient;
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
import React from 'react';
import { Button, Form, Input, Layout } from 'antd';
import { useNavigate } from "react-router-dom";


// eslint-disable-next-line react/prop-types
function NewPatient() {

    const navigateTo = useNavigate();

    async function onFinish(values) {
        var url = `https://localhost:7098/adres`.concat("?ulica=", values["ulica"], "&nrDomu=", values["nrdomu"], "&nrMieszkania=", values["nrmieszkania"], "&miejscowosc=", values["miejscowosc"]);

        var response = await fetch(url, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });
        if (response.ok) {
            const adres = await response.json()
            console.log(adres)
            response = await fetch(`https://localhost:7098/api/pacjent`, {
                method: 'POST',
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    "email": values["email"],
                    "haslo": values["password"],
                    "imie": values["name"],
                    "nazwisko": values["surname"],
                    "pesel": values["pesel"],
                    "telefon": values["phone"],
                    "adresId": adres["id"]
                })
            });

            if (response.ok) {
                const pacjent = await response.json()
                console.log(pacjent)
                navigateTo("/pacjenci/" + pacjent["id"]);
            } else {
                await fetch(`https://localhost:7098/adres` + "/" + adres["id"], {
                    method: 'DELETE',

                })
                console.log("Patient was not created.")
            }

        } else {

            console.log("Adress was not created.")
        }

    };
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <Layout style={{ alignItems: "center" } }>
            <Form 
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
            initialValues={{
                remember: true,
            }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="on"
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
                label="Password"
                name="password"
                rules={[
                    {
                        required: true,
                        message: 'Wprowadz 12 znakowe haslo!',
                        len: 12
                    },
                ]}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item
                label="Imie"
                name="name"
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
                name="surname"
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
                label="Pesel"
                name="pesel"
                rules={[
                    {
                        required: true,
                        message: '11 cyfrowy numer Pesel jest wymagany!',
                        pattern: new RegExp(/^(?:\d{11})$/),
                       
                    },
                ]}
            >
                <Input />
                </Form.Item>

            <Form.Item
                label="Telefon"
                name="phone"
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
                name="ulica"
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
                name="nrdomu"
                rules={[
                    {
                        required: true,
                        message: 'Podaj numer budynku.',
                        max: 10

                    },
                ]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Nr Mieszkania"
                name="nrmieszkania"
                rules={[
                    {
                        required: false,
                        max: 10,
                        message: 'Maksymalnie 10 znaków.'
                    },
                ]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Miejscowosc"
                name="miejscowosc"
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

export default NewPatient;
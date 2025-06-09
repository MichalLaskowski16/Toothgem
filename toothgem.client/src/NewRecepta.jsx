/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Layout, DatePicker, Select } from 'antd';
import { useNavigate } from "react-router-dom";

function NewRecepta() {
    const navigateTo = useNavigate();

    const [pacjenci, setPacjenci] = useState([]);
    const [pracownicy, setPracownicy] = useState([]);

    useEffect(() => {
        fetch('https://localhost:7098/api/pacjent')
            .then(response => response.json())
            .then(data => setPacjenci(data));

        fetch('https://localhost:7098/api/pracownik')
            .then(response => response.json())
            .then(data => setPracownicy(data.results));

        }, []);

    async function onFinish(values) {
        const response = await fetch(`https://localhost:7098/api/recepta`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                "data": values["data"].toISOString().split("T")[0],
                "lek": values["lek"],
                "opis": values["opis"] ?? null,
                "pacjentId": values["pacjentId"],
                "pracownikId": values["pracownikId"]
            })
        });
        
        if (response.ok) {
            const recepta = await response.json();
            console.log(recepta);
            navigateTo("/recepta/" + recepta["id"]);
        } else {
            const errorText = await response.text();
            console.error("Błąd serwera:", response.status, errorText);
        }
    }

    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <Layout style={{ alignItems: "center" }}>
            <Form
                name="basic"
                labelCol={{ span: 8 }}
                wrapperCol={{ span: 16 }}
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
                    label="Data"
                    name="data"
                    rules={[
                        {
                            required: true,
                            message: 'Data jest wymagana!',
                        },
                    ]}
                >
                    <DatePicker
                        format="YYYY-MM-DD"
                        style={{ width: '100%' }}
                    />
                </Form.Item>

                <Form.Item
                    label="Lek"
                    name="lek"
                    rules={[
                        {
                            required: true,
                            message: 'Lek jest wymagany!',
                        },
                    ]}
                >
                    <Input.TextArea rows={4} placeholder='Wpisz nazwę leku'/>
                </Form.Item>

                <Form.Item
                    label="Opis"
                    name="opis"
                    rules={[
                        {
                            required: true,
                            message: 'Opis jest wymagany!',
                        },
                    ]}
                >
                    <Input.TextArea rows={4}  placeholder='Wpisz opis przyjmowania leku'/>
                </Form.Item>

                <Form.Item
                    label="Pacjent"
                    name="pacjentId"
                    rules={[
                        {
                            required: true,
                            message: 'Pacjent jest wymagany!',
                        },
                    ]}
                >
                    <Select
                        showSearch
                        placeholder="Wybierz pacjenta"
                        style={{ width: '100%' }}
                        filterOption={(input, option) => {
                            return option?.children.toLowerCase().includes(input.toLowerCase());
                        }}
                    >
                        {pacjenci.map(pacjent => {
                            const displayText = `${pacjent.id} - ${pacjent.imie} ${pacjent.nazwisko}`;
                            return (
                                <Select.Option key={pacjent.id} value={pacjent.id}>
                                    {displayText}
                                </Select.Option>
                            );
                        })}
                    </Select>

                </Form.Item>

                <Form.Item
                    label="Pracownik"
                    name="pracownikId"
                    rules={[
                        {
                            required: true,
                            message: 'Pracownik jest wymagany!',
                        },
                    ]}
                >
                    <Select
                        showSearch
                        placeholder="Wybierz pracownika"
                        style={{ width: '100%' }}
                        filterOption={(input, option) => {
                            return option?.children.toLowerCase().includes(input.toLowerCase());
                        }}
                    >
                        {pracownicy.map(pracownik => {
                            const displayText = `${pracownik.id} - ${pracownik.imie} ${pracownik.nazwisko}`;
                            return (
                                <Select.Option key={pracownik.id} value={pracownik.id}>
                                    {displayText}
                                </Select.Option>
                            );
                        })}
                    </Select>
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

export default NewRecepta;
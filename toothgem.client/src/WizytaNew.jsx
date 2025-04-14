import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Layout, DatePicker, Select } from 'antd';
import { useNavigate } from "react-router-dom";

function WizytaNew() {
    const navigateTo = useNavigate();

    const [pacjenci, setPacjenci] = useState([]);
    const [pracownicy, setPracownicy] = useState([]);
    const [placowki, setPlacowki] = useState([]);

    useEffect(() => {
        fetch('https://localhost:7098/api/pacjent')
            .then(response => response.json())
            .then(data => setPacjenci(data));

        fetch('https://localhost:7098/api/pracownik')
            .then(response => response.json())
            .then(data => setPracownicy(data));

        fetch('https://localhost:7098/api/placowka')
            .then(response => response.json())
            .then(data => setPlacowki(data));
    }, []);

    async function onFinish(values) {
        const response = await fetch(`https://localhost:7098/api/wizyta`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                "data": values["data"].toISOString(),
                "pacjentId": values["pacjentId"],
                "pracownikId": values["pracownikId"],
                "placowkaId": values["placowkaId"],
                "status": "Zaplanowana",
                "opis": values["opis"]
            })
        });

        if (response.ok) {
            const wizyta = await response.json();
            console.log(wizyta);
            navigateTo("/wizyty/" + wizyta["id"]);
        } else {
            console.log("Wizyta was not created.");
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
                        showTime
                        format="YYYY-MM-DD HH:mm"
                        style={{ width: '100%' }}
                    />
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

                <Form.Item
                    label="Placowka"
                    name="placowkaId"
                    rules={[
                        {
                            required: true,
                            message: 'Placowka jest wymagana!',
                        },
                    ]}
                >
                    <Select
                        showSearch
                        placeholder="Wybierz placowke"
                        style={{ width: '100%' }}
                        filterOption={(input, option) => {
                            return option?.children.toLowerCase().includes(input.toLowerCase());
                        }}
                    >
                        {placowki.map(placowka => {
                            const displayText = placowka.nazwa;
                            return (
                                <Select.Option key={placowka.id} value={placowka.id}>
                                    {displayText}
                                </Select.Option>
                            );
                        })}
                    </Select>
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
                    <Input.TextArea rows={4} />
                </Form.Item>

                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>
        </Layout>
    );
}

export default WizytaNew;
import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Layout, DatePicker, Select } from 'antd';
import { useNavigate } from "react-router-dom";
import { getEntityById } from './utils/entityCache';
import { fetchPacjents, fetchPracowniks} from './utils/apiHelpers';

function NewZwolnienie() {
    const navigateTo = useNavigate();

    const [pacjenci, setPacjenci] = useState([]);
    const [pracownicy, setPracownicy] = useState([]);

    useEffect(() => {
        fetchPacjents()
            .then(data => setPacjenci(data));

        fetchPracowniks()
            .then(data => setPracownicy(data.results));

        }, []);

    async function onFinish(values) {
        const response = await fetch(`https://localhost:7098/api/zwolnienie`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                "dataWystawienia": values["dataWystawienia"].toISOString().split("T")[0],
                "dataOd": values["dataOd"].toISOString().split("T")[0],
                "dataDo": values["dataDo"].toISOString().split("T")[0],
                "opis": values["opis"] ?? null,
                "pacjentId": values["pacjentId"],
                "pracownikId": values["pracownikId"],
                
            })
        });
        
        if (response.ok) {
            const zwolnienie = await response.json();
            console.log(zwolnienie);
            navigateTo("/zwolnienie/" + zwolnienie["id"]);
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
                    label="Data Wystawienia"
                    name="dataWystawienia"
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
                    label="Data Od"
                    name="dataOd"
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
                    label="Data Do"
                    name="dataDo"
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
                label="Opis"
                name="opis"
                rules={[
                    {
                    required: false,
                    },
                ]}
                >
            <Input.TextArea rows={4} placeholder="Wpisz opis zwolnienia (opcjonalnie)" />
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

export default NewZwolnienie;
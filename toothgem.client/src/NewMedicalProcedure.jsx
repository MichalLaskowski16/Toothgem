/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Form, Input, Select, Space, Card } from 'antd';
import { useNavigate } from "react-router-dom";
import { InputNumber } from 'antd';
import axios from 'axios';
const { Option } = Select;

function NewMedicalProcedure({ tooth, isVisible, onCancel, appointment }) {
    const [form] = Form.useForm();
    const [zabiegi, setZabiegi] = useState([]);
    const [loading, setLoading] = useState(true);
    async function onFinish(values) {

        var body =
        {
            "zabiegId": values["zabieg"],
            "ilosc" : values["ilosc"],
            "wizytaId": appointment,
            "zabId": tooth
        };

        console.log(body)

        var response = await fetch("https://localhost:7098/api/zabiegwizyta", {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(body)
        });

        window.location.reload();


    };

    useEffect(() => {
        axios.get('/api/zabieg')
            .then(response => {
                setZabiegi(response.data.results);
            })
            .catch(error => {
                console.error('Błąd ładowania danych:', error);
            })
            .finally(() => setLoading(false));
    }, []);


    if (!isVisible) return null;

    return (
        <div style={{ width: "50vh", position: "absolute", top: "50%", left: "50%", backgroundColor: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)", transform: "translate(-50%, -50%)", }}>
            <Form onFinish={onFinish} form={form} style={{ textAlign: "right" }} labelCol={{ span: 8 }} wrapperCol={{ span: 8 }} >
                <Form.Item name="ilosc" label="Ilosc" rules={[{ required: true }]}>
                    <InputNumber min={0} max={100}  defaultValue={0} />
                </Form.Item>
                <Form.Item
                    label="Zabieg"
                    name="zabieg"
                    rules={[{ required: true }]}
                >
                    <Select
                        loading={loading}
                        allowClear
                    >
                        {zabiegi.map(z => (
                            <Option key={z.id} value={z.id}>
                                {z.nazwa}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit">
                            Submit
                        </Button>
                        <Button onClick={onCancel}>
                            Cancel
                        </Button>
                    </Space>
                </Form.Item>

            </Form>
        </div>
    );
}


export default NewMedicalProcedure;
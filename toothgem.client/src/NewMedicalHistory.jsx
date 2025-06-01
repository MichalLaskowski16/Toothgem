/* eslint-disable no-unused-vars */
import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Form, Input, Select, Space, Card } from 'antd';
import { useNavigate } from "react-router-dom";
const { TextArea } = Input;
function NewMedicalHistory({ tooth, isVisible, onCancel, appointment }) {
    const [form] = Form.useForm();

    async function onFinish(values) {

        var body =
        {
            "opis": values["description"],
            "wizytaId": appointment,
            "zabId": tooth
        };
     
        console.log(body)

        var response = await fetch("https://localhost:7098/api/historiamedyczna", {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(body)
        });

        window.location.reload();


    };

    useEffect(() => {
        
    }, []);


    if (!isVisible) return null;

    return (
        <div style={{ width: "50vh", position: "absolute", top: "50%", left: "50%", backgroundColor: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)", transform: "translate(-50%, -50%)", }}>
            <Form onFinish={onFinish} form={form} style={{ textAlign: "right" }} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} >
                <Form.Item name="description" label="Descrption" rules={[{ required: true }]}>
                    <Input.TextArea />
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


export default NewMedicalHistory;
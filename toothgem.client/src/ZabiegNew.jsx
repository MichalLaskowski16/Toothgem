// eslint-disable-next-line no-unused-vars
import React from 'react';
import { Button, Form, Input, Layout } from 'antd';
import { useNavigate } from "react-router-dom";

function ZabiegNew() {

    const navigateTo = useNavigate();

    async function onFinish(values) {

        var response = await fetch(`https://localhost:7098/api/zabieg`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                "nazwa": values["nazwa"],
                "cena": values["cena"],
                "opis": values["opis"]
            })
        });

        if (response.ok) {
            const zabieg = await response.json()
            console.log(zabieg)
            navigateTo("/zabiegi/" + zabieg["id"]);
        } else {
            console.log("Zabieg was not created.")
        }

    };
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <Layout style={{ alignItems: "center" }}>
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
                    label="Nazwa"
                    name="nazwa"
                    rules={[
                        {
                            required: true,
                            message: 'Nazwa jest wymagana!',
                            type: 'nazwa',
                            max: 50
                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Cena"
                    name="cena"
                    rules={[
                        {
                            required: true,
                            message: 'Poprawna cena jest wymagana!',
                            pattern: new RegExp(/^\d+$/)
                        },
                    ]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Opis"
                    name="opis"
                    rules={[
                        {
                            required: true,
                            message: 'Opis jest wymagany!'
                        },
                    ]}
                >
                    <Input />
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

export default ZabiegNew;
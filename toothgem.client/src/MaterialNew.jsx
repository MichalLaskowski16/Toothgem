import React from 'react';
import { Button, Form, Input, Layout } from 'antd';
import { useNavigate } from "react-router-dom";

function MaterialNew() {
    const navigateTo = useNavigate();

    async function onFinish(values) {
        var response = await fetch(`https://localhost:7098/api/material`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                "nazwa": values["nazwa"]
            })
        });

        if (response.ok) {
            const material = await response.json();
            console.log(material);
            navigateTo("/materialy/" + material["id"]);
        } else {
            console.log("Material was not created.")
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
                style={{ width: 600, marginTop: "100px" }}
                initialValues={{ remember: true }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="on"
            >
                <Form.Item
                    label="Nazwa"
                    name="nazwa"
                    rules={[{ required: true, message: 'Nazwa jest wymagana!', max: 50 }]}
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

export default MaterialNew;
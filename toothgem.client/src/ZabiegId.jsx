import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Space } from 'antd';

function Zabiegs() {
    const [zabieg, setZabieg] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        getZabieg();
    }, []);

    async function getZabieg() {
        const url = `https://localhost:7098/api/zabieg/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setZabieg(data);
        }
    }

    if (!zabieg) {
        return <p><em>Loading...</em></p>;
    }

    return (
        <Space direction="vertical" style={{ width: '100%', padding: '20px' }}>
            <Card
                title={zabieg.nazwa}
                bordered={false}
                style={{ width: '100%', boxShadow: "2px 2px 10px steelblue", borderRadius: "3px" }}
            >
                <p><strong>Cena:</strong> {zabieg.cena} PLN</p>
                <p><strong>Opis:</strong> {zabieg.opis}</p>
            </Card>
        </Space>
    );
}

export default Zabiegs;

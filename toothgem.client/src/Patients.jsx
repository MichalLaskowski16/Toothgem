

import { Button, Space,Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoPersonAddOutline } from "react-icons/io5";
import GenericListView from './utils/GenericListView';

function Patients() {
    return (
        <>
          
            <Divider className="divider1" />
            <GenericListView endpoint={'https://localhost:7098/api/pacjent/lista'} columns={['id', 'email', 'imie', 'nazwisko', 'pesel', 'telefon']} redirect="/pacjenci/"></GenericListView>
            <Space direction="horizontal" align="end" style={{ margin: "1;" }}>
                <Link to={"/pacjenci/nowy"} style={{ margin: "0,0,0,0;" }}>
                    <Button className="add-button"><IoPersonAddOutline style={{ color: "white" }} /></Button>
                </Link>
            </Space>
            
        </>
    );
}

export default Patients;
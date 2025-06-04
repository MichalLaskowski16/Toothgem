

import { Button,Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoPersonAddOutline } from "react-icons/io5";
import GenericListView from './utils/GenericListView';

function Patients() {
    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10, marginRight: 20, marginTop: 10 }}>
            <Link to={"/pacjenci/nowy"} style={{ margin: "0,0,0,0;" }}>
                <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}><IoPersonAddOutline style={{ color: "white" }} />Dodaj Pacjenta</Button>
                </Link>
            </div>
            <Divider className="divider1" />
            <GenericListView endpoint={'pacjent/lista'} columns={['id', 'email', 'imie', 'nazwisko', 'pesel', 'telefon']} redirect="/pacjenci/"></GenericListView>
            
        </>
    );
}

export default Patients;
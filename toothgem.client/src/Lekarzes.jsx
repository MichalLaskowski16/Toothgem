
import { Button,  Space,  Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import { getLekarze } from './utils/apiHelpers/pracownikApiHelper';
import { getEntityById } from './utils/entityCache';


import GenericListView from './utils/GenericListView';




function Lekarzes(){
  
    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10, marginRight: 20, marginTop: 10 }}>
                <Link to={"/lekarze/nowy"}>
                    <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}><IoMdAdd style={{ color: "white" }} />Dodaj Lekarza</Button>
                </Link>
            </div>
            <Divider className="divider1" />

            <GenericListView endpoint={'pracownik/lista'} columns={['id', 'email', 'imie', 'nazwisko', 'telefon']} redirect="/lekarze/" />


        </>
    );
}

export default Lekarzes;
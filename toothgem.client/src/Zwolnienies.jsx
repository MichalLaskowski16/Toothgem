
import { Button, Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";

import GenericListView from './utils/GenericListView';



function Zwolnienies(){
  
    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10, marginRight: 20, marginTop: 10 }}>
                <Link to={"/zwolnienie/nowy"}>
                    <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}><IoMdAdd style={{ color: "white" }} />Dodaj Zwolnienie</Button>
                </Link>
            </div>
            <Divider className="divider1" />
            <GenericListView endpoint={'zwolnienie'} columns={['id', 'dataWystawienia', 'opis', 'pacjent','pesel' ,'lekarz']} redirect="/zwolnienie/" />
        </>
    );
}

export default Zwolnienies;
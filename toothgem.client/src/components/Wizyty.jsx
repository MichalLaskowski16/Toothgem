
import { Button, Space, Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import GenericListView from '../utils/GenericListView';
function Wizyty() {



    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10, marginRight: 20, marginTop: 10 }}>
                <Link to={"/wizyty/nowy"}>
                    <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}><IoMdAdd style={{ color: "white" }} />Nowa Wizyta</Button>
                </Link>
            </div>
            <Divider className="divider1" />
            <GenericListView endpoint={'wizyta'} columns={['id', 'status', 'data', 'pacjent', 'pesel', 'lekarz']} redirect="/wizyty/" />

        </>
    );
}


export default Wizyty

import { Button,   Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import GenericListView from './utils/GenericListView';
function Materials() {

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10, marginRight: 20, marginTop: 10 }}>

                <Link to={"/materialy/nowy"}>
                    <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}><IoMdAdd style={{ color: "white" }} />Dodaj Material</Button>
                </Link>
            </div>   
            <Divider className="divider1" />
            <GenericListView endpoint={'material'} columns={['id', 'nazwa']} redirect="/materialy/" />
        </>
    );
}

export default Materials;
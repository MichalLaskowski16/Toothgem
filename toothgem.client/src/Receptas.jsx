
import { Button, Divider } from 'antd';

import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";


import GenericListView from './utils/GenericListView.jsx';
function Receptas() {

  return (
      <>
       <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10, marginRight: 20, marginTop: 10 }}>
      
        <Link to={"/recepta/nowy"}>
                  <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}><IoMdAdd style={{ color: "white" }} />Dodaj Receptę</Button>
        </Link>
      </div>     
      <Divider className="divider1" />
          <GenericListView endpoint={'recepta'} columns={['id', 'pacjent','pesel','lekarz','data', 'lek', 'opis']} redirect="/recepta/"></GenericListView>
    </>
  );
}

export default Receptas;


import { Divider } from 'antd';

import GenericListView from './utils/GenericListView';
function Faktury() {


    return (
        <>
            <Divider className="divider1" />
            
            <GenericListView endpoint={'faktura'} columns={['id', 'sygnatura', 'nip', 'data', 'kwota', 'vat', 'wizytaId']} redirect="/faktura/" />
        </>
    );
}


export default Faktury
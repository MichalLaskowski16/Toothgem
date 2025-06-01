
import { Divider } from 'antd';

import GenericListView from './utils/GenericListView';
function Paragony() {

    return (
        <>
            <Divider className="divider1" />    
            <GenericListView endpoint={'paragon'} columns={['id', 'sygnatura', 'data', 'kwota', 'vat', 'wizytaId']} redirect="/paragon/" />
        </>
    );
}


export default Paragony
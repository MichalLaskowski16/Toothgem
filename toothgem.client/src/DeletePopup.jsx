/* eslint-disable react/prop-types */
import { Button } from 'antd';
function DeletePopup({ handleDeleteTrue, handleDeleteFalse }) {
    return (
        <div className="modal">
            <div>
                <p>Czy chcesz usunac ten rekord?</p>
                <Button color="pink" variant="solid" style={{ margin: "25px" }} onClick={handleDeleteFalse}>Nie</Button>
                <Button color="cyan" onClick={handleDeleteTrue} style={{ margin: "25px" }}>
                    Tak
                </Button>
            </div>
        </div>
    );
}

export default DeletePopup;
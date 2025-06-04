/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */
import { useState } from 'react';
import {useNavigate } from "react-router-dom";
import { Button, Skeleton } from "antd";

function GenericTable({ data, columns, redirect }) {
	const navigateTo = useNavigate();
	if (!data || data.length === 0 || !columns || columns.length ===0) {
		return <Skeleton active/>;
	}

	function createHeaders(){
		return columns.map(h => <th key={h}>{h.toUpperCase()}</th>);
	}

	function createTableData() {
		return data.map(d => <tr>{columns.map(c => { if (c == 'id') { return <td><Button type="primary" style={{ backgroundColor: '#91bccc' }}  onClick={() => navigateTo(`${redirect}${d[c]}`)}>{d[c]}</Button></td> } else return <td>{d[c]}</td>; })}</tr>);
	}

	
	return (
		<>
			<table className="medical-table">
				<tr>{createHeaders()}</tr>
				{createTableData()}
			</table>
		</>
	);


}

export default GenericTable;
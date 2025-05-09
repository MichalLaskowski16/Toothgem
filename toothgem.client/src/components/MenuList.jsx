/* eslint-disable react/prop-types */
import { Menu } from 'antd';
import { BarsOutlined } from '@ant-design/icons';
import { FaUserDoctor, FaHouseMedicalCircleCheck } from "react-icons/fa6";
import { IoIosPeople } from "react-icons/io";
import { FaBookMedical } from "react-icons/fa";
import { FaSyringe } from "react-icons/fa";
import { Link } from "react-router-dom";
import { GiMedicines } from "react-icons/gi";
import { FaTooth } from "react-icons/fa";


const MenuList = ({ darkTheme}) => {
    return (
        <Menu theme={darkTheme ? 'dark' : 'light'} mode="inline" className="menu-bar">
            <Menu.Item key="wizyty" icon={<FaBookMedical />}>Wizyty <Link to="/wizyty" /></Menu.Item>
            <Menu.Item key="kalendarz" icon={<FaBookMedical />}>Kalendarz <Link to="/kalendarz" /></Menu.Item>
            <Menu.Item key="pacjenci" icon={<IoIosPeople />}>Pacjenci  <Link to="/pacjenci" /></Menu.Item>
            <Menu.Item key="recepty" icon={<GiMedicines />}>Recepty <Link to="/recepta" /></Menu.Item>
            <Menu.Item key="zwolnienia" icon={<FaHouseMedicalCircleCheck />}>Zwolnienia L4 <Link to="/zwolnienia" /></Menu.Item>
            <Menu.Item key="lekarze" icon={<FaUserDoctor />}>Lekarze <Link to="/lekarze" /></Menu.Item>
            <Menu.Item key="placowki" icon={<FaUserDoctor />}>Placowki <Link to="/placowki" /></Menu.Item>
            <Menu.Item key="zabiegi" icon={<FaTooth />}>Zabiegi <Link to="/zabiegi" /></Menu.Item>
            <Menu.Item key="materialy" icon={<FaSyringe />}>Materialy <Link to="/materialy" /></Menu.Item>
            <Menu.SubMenu key="subtasks" icon={<BarsOutlined />} title="Dokumenty">
                <Menu.Item key="task-1">Paragony <Link to="/paragony" /></Menu.Item>
                <Menu.Item key="task-2">Faktury <Link to="/faktury" /></Menu.Item>
            </Menu.SubMenu>
        </Menu>
    );

};



export default MenuList
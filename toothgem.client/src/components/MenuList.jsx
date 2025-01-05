/* eslint-disable react/prop-types */
import { Menu } from 'antd';
import { BarsOutlined } from '@ant-design/icons';
import { FaUserDoctor, FaHouseMedicalCircleCheck } from "react-icons/fa6";
import { IoIosPeople } from "react-icons/io";
import { FaBookMedical, FaTooth } from "react-icons/fa";
import { Link } from "react-router-dom";




const MenuList = ({ darkTheme}) => {
    return (
        <Menu theme={darkTheme ? 'dark' : 'light'} mode="inline" className="menu-bar">
            <Menu.Item key="wizyty" icon={<FaTooth />}>Wizyty
            </Menu.Item>
            <Menu.Item key="pacjenci" icon={<IoIosPeople />}>Pacjenci  <Link to="/pacjenci" /></Menu.Item>
            <Menu.Item key="recepty" icon={<FaBookMedical />}>Recepty</Menu.Item>
            <Menu.Item key="zwolnienia" icon={<FaHouseMedicalCircleCheck />}>Zwolnienia L4</Menu.Item>
            <Menu.Item key="lekarze" icon={<FaUserDoctor />}>Lekarze</Menu.Item>
            <Menu.SubMenu key="subtasks" icon={<BarsOutlined />} title="Tasks">
                <Menu.Item key="task-1">Task 1</Menu.Item>
            </Menu.SubMenu>
        </Menu>
    );

};



export default MenuList
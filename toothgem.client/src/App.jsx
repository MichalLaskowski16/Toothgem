import { useState } from 'react';
import { Button, Layout, theme } from 'antd';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import Logo from './components/Logo';
import MenuList from './components/MenuList';
import ToggleThemeButton from './components/ToggleThemeButton';
import { BrowserRouter as Router,Routes, Route } from "react-router-dom";
import Patients from './Patients.jsx'
const { Header, Content, Sider } = Layout;


function App() {

    const [darkTheme, setDarkTheme] = useState(true)
    const [collapsed, setCollapsed] = useState(false)


    const {
        token: { colorBgContainer
        }

    } = theme.useToken();

    
    const toggleTheme = () => {
        setDarkTheme(!darkTheme);
    };
  
        return (
            <Router>
                <Layout>
                    <Sider collapsed={collapsed} collapsible trigger={null} className='sidebar' theme={darkTheme ? 'dark' : 'light'}>
                        <Logo />
                        <MenuList darkTheme={darkTheme} />
                        <ToggleThemeButton darkTheme={darkTheme} toggleTheme={toggleTheme} />
                    </Sider>
                    <Layout>
                        <Header style={{ padding: 0, background: colorBgContainer }}>
                            <Button className="toggle" onClick={() => setCollapsed(!collapsed)} type='text' icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} />
                        </Header>
                        <Content>
                            <Routes>
                                <Route exact path="/" element={<Patients />} />
                                <Route path="/pacjenci" element={<Patients />} />
                            </Routes>
                            
                        </Content>
                    </Layout>
                </Layout>
            </Router>
        );
    
}

export default App;
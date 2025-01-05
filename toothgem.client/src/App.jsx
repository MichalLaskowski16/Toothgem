import { useState } from 'react';
import { Button, Layout, theme } from 'antd';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import Logo from './components/Logo';
import MenuList from './components/MenuList';
import ToggleThemeButton from './components/ToggleThemeButton';

const { Header, Sider } = Layout;


function App() {

    const [darkTheme, setDarkTheme] = useState(true)
    const [collapsed, setCollapsed] = useState(false)


    const {
        token: { colorBgContainer
        }

    } = theme.useToken();

    
    const toggleTheme = () => {
        setDarkTheme(!darkTheme); 
    }
    return (
        <Layout>
            <Sider collapsed={collapsed} collapsible trigger={null } className='sidebar' theme={darkTheme? 'dark':'light'}>
                <Logo />
                <MenuList darkTheme={darkTheme} />
                <ToggleThemeButton darkTheme={darkTheme} toggleTheme={toggleTheme } />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }}>
                    <Button className="toggle" onClick={() => setCollapsed(!collapsed)} type='text' icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} />
                </Header>
            </Layout>
        </Layout>
    );
}

export default App;
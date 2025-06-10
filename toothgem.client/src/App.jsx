import { useState } from 'react';
import { Button, Layout, theme, ConfigProvider } from 'antd';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import Logo from './components/Logo';
import MenuList from './components/MenuList';
import ToggleThemeButton from './components/ToggleThemeButton';
import { BrowserRouter as Router,Routes, Route } from "react-router-dom";
import Patients from './Patients.jsx'
import NewPatient from './NewPatient.jsx'
import EditPatient from './EditPatient.jsx'
import PacjentId from './PacjentId.jsx'
import Kalendarz from './Kalendarz.jsx'
import Zabiegs from './Zabiegs.jsx'
import ZabiegId from './ZabiegId.jsx'
import ZabiegNew from './ZabiegNew.jsx'
import Placowkas from './Placowkas.jsx'
import PlacowkaId from './PlacowkaId.jsx'
import PlacowkaNew from './PlacowkaNew.jsx'
import Materials from './Materials.jsx'
import MaterialId from './MaterialId.jsx'
import MaterialNew from './MaterialNew.jsx'
import Paragony from './Paragony.jsx'
import ParagonId from './ParagonId.jsx'
import Faktury from './Faktury.jsx'
import FakturaId from './FakturaId.jsx'
import Wizyty from './components/Wizyty.jsx'
import WizytaId from './WizytaId';
import WizytaNew from './WizytaNew.jsx'
import Receptas from './Receptas.jsx';
import ReceptaId from './ReceptaId.jsx';
import NewRecepta from './NewRecepta.jsx';
import Zwolnienies from './Zwolnienies.jsx';
import NewZwolnienie from './NewZwolnienie.jsx';
import ZwolnienieId from './ZwolnienieId.jsx';
import Lekarzes from './Lekarzes.jsx';
import NewLekarz from './NewLekarz.jsx';
import LekarzId from './LekarzId.jsx';
import LekarzEdit from './LekarzEdit.jsx';
const { Header, Content, Sider, Footer } = Layout;


const { defaultAlgorithm } = theme;
const customAlgorithm = (seedToken) => {
    const defaultTokens = defaultAlgorithm(seedToken);
    return {
        ...defaultTokens,
        colorPrimary: '#ff5733',
        borderRadius: 4,
        colorBorder: '#40717d'
    };
};

function App() {

    const [darkTheme, setDarkTheme] = useState(true)
    const [collapsed, setCollapsed] = useState(false)

    const toggleTheme = () => {
        setDarkTheme(!darkTheme);
    };
  
    return (
        <ConfigProvider
            theme={{
                algorithm: customAlgorithm,
            }}
        >
            <Router>
                <Layout hasSider={ true} className="layout1">
                    <Sider collapsed={collapsed} collapsible trigger={null} className='sidebar' theme={darkTheme ? 'dark' : 'light'}>
                        <Logo />
                        <MenuList darkTheme={darkTheme} />
                        <ToggleThemeButton darkTheme={darkTheme} toggleTheme={toggleTheme} />
                    </Sider>
                    <Layout>
                        <Header style={{ padding: 0, background: '#fff'}}>
                            <Button className="toggle" onClick={() => setCollapsed(!collapsed)} type='text' icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} />
                        </Header>
                        <Content className="content1">
                            <Routes>
                                <Route exact path="/" element={<Patients />} />
                                <Route exact path="/wizyty" element={<Wizyty />} />
                                <Route exact path="/wizyty/:id" element={<WizytaId />} />
                                <Route exact path="/wizyty/nowy" element={<WizytaNew />} />
                                <Route path="/pacjent/lista" element={<Patients />} />
                                <Route exact path="/pacjenci/:id" element={<PacjentId />} />
                                <Route exact path="/pacjenci/:id/edycja" element={<EditPatient />} />
                                <Route exact path="/pacjenci/nowy" element={<NewPatient />} />
                                <Route path="/recepta" element={<Receptas />} />
                                <Route exact path="/recepta/:id" element={<ReceptaId />} />
                                <Route exact path="/recepta/nowy" element={<NewRecepta />} />
                                <Route path="/kalendarz" element={<Kalendarz />} />
                                <Route path="/zwolnienie" element={<Zwolnienies />} />
                                <Route exact path="/zwolnienie/:id" element={<ZwolnienieId />} />
                                <Route exact path="/zwolnienie/nowy" element={<NewZwolnienie />} />
                                <Route path="/lekarze" element={<Lekarzes />} />
                                <Route exact path="/lekarze/nowy" element={<NewLekarz />} />
                                <Route exact path="/lekarze/:id" element={<LekarzId />} />
                                <Route exact path="/lekarze/:id/edycja" element={<LekarzEdit />} />
                                <Route path="/placowki" element={<Placowkas />} />
                                <Route exact path="/placowki/:id" element={<PlacowkaId />} />
                                <Route exact path="/placowki/nowy" element={<PlacowkaNew />} />
                                <Route path="/zabiegi" element={<Zabiegs />} />
                                <Route exact path="/zabiegi/:id" element={<ZabiegId />} />
                                <Route exact path="/zabiegi/nowy" element={<ZabiegNew />} />
                                <Route path="/materialy" element={<Materials />} />
                                <Route exact path="/materialy/:id" element={<MaterialId />} />
                                <Route exact path="/materialy/nowy" element={<MaterialNew />} />
                                <Route exact path="/paragony" element={<Paragony />} />
                                <Route exact path="/paragon/:id" element={<ParagonId />} />
                                <Route exact path="/faktury" element={<Faktury />} />
                                <Route exact path="/faktura/:id" element={<FakturaId />} />
                            </Routes>
                            
                        </Content>
                        <Footer className='footer'>Tooth Gem &copy;2025 Created by PJWSTK</Footer>
                    </Layout>
                </Layout>
            </Router>
        </ConfigProvider>
        );
    
}

export default App;
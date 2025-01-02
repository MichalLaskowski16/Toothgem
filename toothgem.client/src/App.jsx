
import { useEffect} from 'react';
import './App.css';



function App() {

    async function fetchData() {
        try {
            const res = await fetch('https://localhost:7098/api/pacjent');
            const data = res.json();
            return data;
        } catch (err) {
            console.log(err)

        }
    }

    useEffect(() => {
        console.log(fetchData())
    }, []);
}

export default App;
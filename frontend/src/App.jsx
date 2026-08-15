import './App.css';
import Contactos from './pages/Contactos';

function App() {
    return (
        <div className="app">

            <header className="app-header">

                <div className="header-container">

                    <a
                        href="/"
                        className="brand"
                        aria-label="SmartInfo"
                    >
                        <img
                            src="/logo-smartinfo.png"
                            alt="SmartInfo"
                            className="brand-logo"
                        />
                    </a>

                    <div className="header-info">

                        <h1>Gestión de Contactos</h1>

                        <p>
                            Administración de contactos
                        </p>

                    </div>

                </div>

            </header>

            <Contactos />

        </div>
    );
}

export default App;


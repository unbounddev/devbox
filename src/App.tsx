import '@vscode/codicons/dist/codicon.css';
import './App.css';
import {
    FluentProvider,
    webDarkTheme
} from "@fluentui/react-components";
import 'dockview-react/dist/styles/dockview.css';
import { useState, createContext } from 'react';
import { themeDark, themeVisualStudio } from 'dockview-react';
import MainVerticalSplit from './components/MainVerticalSplit';

export const ThemeContext = createContext(themeVisualStudio);

export default function App() {
    const [theme, setTheme] = useState(themeVisualStudio);
    return (
        <ThemeContext value={{ theme, setTheme }}>
            <FluentProvider theme={webDarkTheme}>
                <div style={{ height: '100dvh' }}>
                    <MainVerticalSplit />
                </div>
            </FluentProvider>
        </ThemeContext>
    );
}
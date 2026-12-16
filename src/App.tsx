import '@vscode/codicons/dist/codicon.css';
import './App.css';
import {
    FluentProvider,
    webDarkTheme
} from "@fluentui/react-components";
import 'dockview-react/dist/styles/dockview.css';
import { useState, createContext, useEffect } from 'react';
import { themeDark, themeVisualStudio, type DockviewTheme } from 'dockview-react';
import MainVerticalSplit from './components/MainVerticalSplit';
import { ActivityContext, ACTIVITIES } from './components/ActivityBar';
import { createKernel, openDataDisk } from 'unkernel/web';

// @ts-ignore
export const ThemeContext = createContext<{theme: DockviewTheme, setTheme: React.Dispatch<React.SetStateAction<DockviewTheme>>}>(null);

const DISTRO_URL = 'distros/alpine.erofs'

export default function App() {
    const [theme, setTheme] = useState(themeVisualStudio);
    const [activity, setActivity] = useState(ACTIVITIES[0]);
    const [vm, setVM] = useState(null);
    useEffect(() => {
        async function createVM(){
            // TODO: create IndexedDB disk
            const vm = await createKernel({ distro: DISTRO_URL })
            setVM(vm)
            const decoder = new TextDecoder('utf-8');
            vm.onOutput((bytes) => console.log(decoder.decode(bytes)))
        }
        createVM()
    }, [])

    return (
        <ThemeContext value={{ theme, setTheme }}>
            <ActivityContext value={{ activity, setActivity }}>
                <FluentProvider theme={webDarkTheme}>
                    <div style={{ height: '100dvh' }}>
                        <MainVerticalSplit />
                    </div>
                </FluentProvider>
            </ActivityContext>
        </ThemeContext>
    );
}
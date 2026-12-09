import {
    SplitviewReact,
    SplitviewReadyEvent,
} from 'dockview-react';
import MainPanel from './MainPanel';
import Panel from './Panel';
import { ThemeContext } from '../App';
import { useContext } from 'react';

export default function MainContent() {
    const { theme } = useContext(ThemeContext);
    return <SplitviewReact 
        className={theme.className}
        orientation="VERTICAL"
        components={{ main: MainPanel, panel: Panel}}
        onReady={(e: SplitviewReadyEvent) => {
            e.api.addPanel({
                component: 'main',
                id: 'main_panel'
            });

            e.api.addPanel({
                component: 'panel',
                id: 'panel',
                size: 0
            });
        }}
    />
}
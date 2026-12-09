import {
    SplitviewReact,
    SplitviewReadyEvent,
} from 'dockview-react';
import MainPanel from './MainPanel';
import Panel from './Panel';

export default function MainContent() {
    return <SplitviewReact 
        className="dockview-theme-abyss"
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
import { 
    SplitviewReact,
    SplitviewReadyEvent
} from 'dockview-react';
import Menubar from './Menubar';
import MainHorizontalSplit from './MainHorizontalSplit';
import Statusbar from './Statusbar';

export default function MainVerticalSplit() {
    return <SplitviewReact 
        className="dockview-theme-abyss"
        orientation="VERTICAL"
        components={{ menubar: Menubar, main: MainHorizontalSplit, statusbar: Statusbar }}
        onReady={(e: SplitviewReadyEvent) => {
            e.api.addPanel({
                component: 'menubar',
                id: 'menubar'
            });
            e.api.addPanel({
                component: 'main',
                id: 'main'
            });
            e.api.addPanel({
                component: 'statusbar',
                id: 'statusbar'
            });
        }}
    />
}
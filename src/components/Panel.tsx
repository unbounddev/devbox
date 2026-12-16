import {
    DockviewDefaultTab,
    DockviewReact,
    DockviewReadyEvent,
    IDockviewPanelHeaderProps,
    IDockviewPanelProps,
} from 'dockview-react';
import MyPanel from './MyPanel';
import { ThemeContext } from '../App';
import { useContext, useState } from 'react';

function Terminal(e: IDockviewPanelProps){
    return <div id={e.api.id}></div>
}

const NonCloseableTab = (props: IDockviewPanelHeaderProps) => {
  return <DockviewDefaultTab {...props} hideClose={true} />;
};

function TerminalPanel(){
    const [terminals, setTerminals] = useState([]);
    const { theme } = useContext(ThemeContext);
    
    return <DockviewReact 
        defaultHeaderPosition='right'
        theme={theme}
        components={{terminal: Terminal}}
        onReady={(e: DockviewReadyEvent) => {
            e.api.addPanel({
                id: 'terminal',
                component: 'terminal'
            })
        }}
    />
}

export default function Panel() {
    const { theme } = useContext(ThemeContext);
    return <DockviewReact
        theme={theme}
        components={{ default: MyPanel, terminal: TerminalPanel }}
        defaultTabComponent={NonCloseableTab}
        onReady={(e: DockviewReadyEvent) => {
            e.api.addPanel({
                id: 'terminal',
                component: 'terminal',
                title: 'Terminal'
            })
        }}
    />
}
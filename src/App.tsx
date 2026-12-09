import './App.css';
import {
      FluentProvider,
      webLightTheme,
      webDarkTheme,
      Button
} from "@fluentui/react-components";
import 'dockview-react/dist/styles/dockview.css';
import {
    DockviewReact,
    DockviewReadyEvent,
    IDockviewPanelProps,
    SplitviewReact,
    SplitviewReadyEvent,
    ISplitviewPanelProps,
    IWatermarkPanelProps
} from 'dockview-react';
import { useEffect } from 'react';

const Default = (props: ISplitviewPanelProps) => {
    return <div style={{ height: '100%', background: 'var(--dv-group-view-background-color)' }}></div>
}

const MyPanel = (props: IDockviewPanelProps) => {
    return <div>{props.api.title}</div>;
};

const WatermarkPanel = (props: IWatermarkPanelProps) => {
    return <div style={{ height: '100%', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <Button appearance="primary">Open Folder</Button>
    </div>
}

const MainPanel = (props: ISplitviewPanelProps) => {
    return <DockviewReact
        className="dockview-theme-abyss"
        components={{ default: MyPanel }}
        watermarkComponent={WatermarkPanel}
    />
}

function Panel() {
    return <DockviewReact
        className="dockview-theme-abyss"
        components={{ default: MyPanel }}
    />
}

function Menubar(props: ISplitviewPanelProps) {
    useEffect(() => {
        props.api.setSize({ size: 30 });
        props.api.setConstraints({ minimumSize: 30, maximumSize: 30 });
    }, [])
    return <div style={{ height: '100%', background: 'var(--dv-group-view-background-color)' }}></div>
}

function Statusbar(props: ISplitviewPanelProps) {
    useEffect(() => {
        props.api.setSize({ size: 20 });
        props.api.setConstraints({ minimumSize: 20, maximumSize: 20 });
    }, [])
    return <div style={{ height: '100%', background: 'var(--dv-group-view-background-color)' }}></div>
}


function MainContent() {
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

function MainVerticalSplit() {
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

function MainHorizontalSplit() {
    return <SplitviewReact 
        className="dockview-theme-abyss"
        components={{default: Default, main: MainContent}}
        orientation="HORIZONTAL"
        onReady={(e: SplitviewReadyEvent) => {
            e.api.addPanel({
                component: 'default',
                id: 'activity_bar',
                size: 50,
                minimumSize: 50,
                maximumSize: 50
            })
            e.api.addPanel({
                component: 'default',
                id: 'primary_sidebar',
                size: 300
            })
            e.api.addPanel({
                component: 'main',
                id: 'main_content'
            })

            const panel1 = e.api.getPanel('primary_sidebar');
            panel1.api.setSize({ size: 300 })
        }}
    />
}

export default function App() {
    return (
        <FluentProvider theme={webDarkTheme}>
            <div style={{ height: '100dvh' }}>
                <MainVerticalSplit />
            </div>
        </FluentProvider>
    );
}
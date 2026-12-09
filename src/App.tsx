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

const TabbedPanel = (props: ISplitviewPanelProps) => {
    return <DockviewReact
        className="dockview-theme-abyss"
        // onReady={onReady}
        components={components}
        watermarkComponent={WatermarkPanel}
    />
}

const components = { default: MyPanel };

export default function App() {
    const onReady = (event: DockviewReadyEvent) => {
        event.api.addPanel({
            id: 'panel_1',
            component: 'default',
            title: 'Panel 1',
        });
        event.api.addPanel({
            id: 'panel_2',
            component: 'default',
            title: 'Panel 2',
            position: { referencePanel: 'panel_1', direction: 'right' },
        });
    };
    return (
        <FluentProvider theme={webDarkTheme}>
            <div style={{ height: '100dvh' }}>
                <SplitviewReact 
                    className="dockview-theme-abyss"
                    components={{default: Default, tabbed: TabbedPanel}}
                    orientation="HORIZONTAL"
                    onReady={(e: SplitviewReadyEvent) => {
                        e.api.addPanel({
                            component: 'default',
                            id: 'panel_1',
                            size: 300
                        })
                        e.api.addPanel({
                            component: 'tabbed',
                            id: 'panel_2'
                        })

                        const panel1 = e.api.getPanel('panel_1');
                        panel1.api.setSize({ size: 300 })
                    }}
                />
            </div>
            {/* <div style={{ height: '100dvh' }}>
                <DockviewReact
                    className="dockview-theme-abyss"
                    onReady={onReady}
                    components={components}
                />
            </div> */}
        
        </FluentProvider>
    );
}
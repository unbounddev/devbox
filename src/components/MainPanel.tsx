import { ISplitviewPanelProps, DockviewReact } from 'dockview-react';
import WatermarkPanel from './WatermarkPanel';
import MyPanel from './MyPanel';

export default function MainPanel(props: ISplitviewPanelProps) {
    return <DockviewReact
        className="dockview-theme-abyss"
        components={{ default: MyPanel }}
        watermarkComponent={WatermarkPanel}
    />
}
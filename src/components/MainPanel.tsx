import { ISplitviewPanelProps, DockviewReact } from 'dockview-react';
import WatermarkPanel from './WatermarkPanel';
import MyPanel from './MyPanel';
import { useContext } from 'react';
import { ThemeContext } from '../App';

export default function MainPanel(props: ISplitviewPanelProps) {
    const { theme } = useContext(ThemeContext);
    return <DockviewReact
        theme={theme}
        components={{ default: MyPanel }}
        watermarkComponent={WatermarkPanel}
    />
}
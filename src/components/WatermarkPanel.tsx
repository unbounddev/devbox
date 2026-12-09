import {
    IWatermarkPanelProps
} from 'dockview-react';
import {
    Button
} from "@fluentui/react-components";

export default function WatermarkPanel(props: IWatermarkPanelProps) {
    return <div style={{ height: '100%', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <Button appearance="primary">Open Folder</Button>
    </div>
}
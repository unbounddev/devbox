import { ISplitviewPanelProps } from 'dockview-react';
import { useEffect } from 'react';

export default function Menubar(props: ISplitviewPanelProps) {
    useEffect(() => {
        props.api.setSize({ size: 30 });
        props.api.setConstraints({ minimumSize: 30, maximumSize: 30 });
    }, [])
    return <div style={{ height: '100%', background: 'var(--dv-group-view-background-color)' }}></div>
}
import {
    ISplitviewPanelProps,
} from 'dockview-react';
import { useEffect } from 'react';

export default function Statusbar(props: ISplitviewPanelProps) {
    useEffect(() => {
        props.api.setSize({ size: 20 });
        props.api.setConstraints({ minimumSize: 20, maximumSize: 20 });
    }, [])
    return <div style={{ height: '100%' }}></div>
}
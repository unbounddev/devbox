import { IDockviewPanelProps } from 'dockview-react';

export default function MyPanel(props: IDockviewPanelProps) {
    return <div>{props.api.title}</div>;
};
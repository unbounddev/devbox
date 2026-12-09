import {
    DockviewReact,
} from 'dockview-react';
import MyPanel from './MyPanel';

export default function Panel() {
    return <DockviewReact
        className="dockview-theme-abyss"
        components={{ default: MyPanel }}
    />
}
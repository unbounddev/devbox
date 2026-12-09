import {
    DockviewReact,
} from 'dockview-react';
import MyPanel from './MyPanel';
import { ThemeContext } from '../App';
import { useContext } from 'react';

export default function Panel() {
    const { theme } = useContext(ThemeContext);
    return <DockviewReact
        theme={theme}
        components={{ default: MyPanel }}
    />
}
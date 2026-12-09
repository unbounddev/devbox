import { SplitviewReact, SplitviewReadyEvent } from 'dockview-react';
import Default from './Default';
import MainContent from './MainContent';
import ActivityBar from './ActivityBar';
import { ThemeContext } from '../App';
import { useContext } from 'react';

export default function MainHorizontalSplit() {
    const { theme } = useContext(ThemeContext);
    return <SplitviewReact 
        className={theme.className}
        components={{default: Default, main: MainContent, activity_bar: ActivityBar}}
        orientation="HORIZONTAL"
        onReady={(e: SplitviewReadyEvent) => {
            e.api.addPanel({
                component: 'activity_bar',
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
import { SplitviewReact, SplitviewReadyEvent } from 'dockview-react';
import Default from './Default';
import MainContent from './MainContent';
import ActivityBar from './ActivityBar';
import PrimarySideBar from './PrimarySideBar';
import { ThemeContext } from '../App';
import { useContext } from 'react';

export default function MainHorizontalSplit() {
    const { theme } = useContext(ThemeContext);
    return <SplitviewReact 
        className={theme.className}
        components={{default: Default, main: MainContent, activity_bar: ActivityBar, primary_sidebar: PrimarySideBar }}
        orientation="HORIZONTAL"
        onReady={(e: SplitviewReadyEvent) => {
            e.api.addPanel({
                component: 'activity_bar',
                id: 'activity_bar'
            })
            e.api.addPanel({
                component: 'primary_sidebar',
                id: 'primary_sidebar'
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
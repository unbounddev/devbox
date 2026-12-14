import { ISplitviewPanelProps } from 'dockview-react';
import { useEffect, useContext } from 'react';
import { ActivityContext } from './ActivityBar';



export default function PrimarySideBar(props: ISplitviewPanelProps){
    const { activity } = useContext(ActivityContext);
    useEffect(() => {
        props.api.setSize({ size: 300 });
    }, [])
    return <activity.component />
}
import { ISplitviewPanelProps } from 'dockview-react';
import { useEffect, createContext } from 'react';
import Explorer from './Explorer'

export const ACTIVITIES = [
    {
        name: "explorer",
        label: "Explorer",
        icon: "codicon-files",
        component: Explorer
    }
]

export const ActivityContext = createContext(null);

export default function ActivityBar(props: ISplitviewPanelProps){
    useEffect(() => {
        props.api.setSize({ size: 50 });
        props.api.setConstraints({ minimumSize: 50, maximumSize: 50 });
    }, [])
    return <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col">
            {ACTIVITIES.map((activity) => (
                <div key={activity.name} className="flex justify-center items-center w-[50px] h-[50px] cursor-pointer icon">
                    <div className={`codicon ${activity.icon} text-2xl!`}></div>
                </div>
            ))}
        </div>
        <div></div>
    </div>
}
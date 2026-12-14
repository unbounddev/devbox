import { ISplitviewPanelProps } from 'dockview-react';
import { useEffect } from 'react';

export default function ActivityBar(props: ISplitviewPanelProps){
    useEffect(() => {
        props.api.setSize({ size: 50 });
        props.api.setConstraints({ minimumSize: 50, maximumSize: 50 });
    }, [])
    return <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col">
            <div className="flex justify-center items-center w-[50px] h-[50px] cursor-pointer icon">
                <div className="codicon codicon-files text-2xl!"></div>
            </div>
        </div>
        <div></div>
    </div>
}
import { ISplitviewPanelProps } from 'dockview-react';

export default function ActivityBar(props: ISplitviewPanelProps){
    return <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col">
            <div className="flex justify-center items-center py-4 cursor-pointer icon">
                <div className="codicon codicon-files text-2xl!"></div>
            </div>
        </div>
        <div></div>
    </div>
}
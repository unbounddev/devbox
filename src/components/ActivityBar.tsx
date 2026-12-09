import { ISplitviewPanelProps } from 'dockview-react';
import { ICONS } from '../Icons';

export default function ActivityBar(props: ISplitviewPanelProps){
    return <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col">
            <div className="flex justify-center items-center py-4 cursor-pointer">
                <img className="w-6 h-6" src={ICONS.DARK.FILES} alt="" />
            </div>
        </div>
        <div></div>
    </div>
}
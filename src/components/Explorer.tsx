import { PaneviewReact, IPaneviewPanelProps } from 'dockview-react';
import { ThemeContext } from '../App';
import { useContext } from 'react';

function Folders(props: IPaneviewPanelProps){
    return <div></div>
}

export default function Explorer(){
    const { theme } = useContext(ThemeContext);
    return <div className="flex flex-col h-full w-full">
        <div className="flex justify-between align-center p-1">
            <div className="flex items-center">
                <div className="px-2">Explorer</div>
            </div>
            <div className="flex items-center">
                <div className="w-[24px] h-[24px] hover:bg-slate-500 flex items-center justify-center rounded cursor-pointer">
                    <div className="codicon codicon-ellipsis"></div>
                </div>
            </div>
        </div>
        <div className="flex-1 min-h-[0px]">
            <PaneviewReact
                components={{default: () => <div></div>, folders: Folders, outline: () => <div></div>, timeline: () => <div></div>}}
                onReady={(e) => {
                    e.api.addPanel({
                        id: 'folders',
                        component: 'folders',
                        title: 'No Folder Opened'
                    });
                    e.api.addPanel({
                        id: 'outline',
                        component: 'outline',
                        title: 'Outline'
                    });
                    e.api.addPanel({
                        id: 'timeline',
                        component: 'timeline',
                        title: 'Timeline'
                    });
                }}
                className={theme.className}
                orientation="VERTICAL"
            />
        </div>
    </div>
}
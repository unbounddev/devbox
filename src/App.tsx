import './App.css';
import {
      FluentProvider,
      webDarkTheme
} from "@fluentui/react-components";
import 'dockview-react/dist/styles/dockview.css';
import MainVerticalSplit from './components/MainVerticalSplit';

export default function App() {
    return (
        <FluentProvider theme={webDarkTheme}>
            <div style={{ height: '100dvh' }}>
                <MainVerticalSplit />
            </div>
        </FluentProvider>
    );
}
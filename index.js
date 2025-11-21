import { AppRegistry } from 'react-native';
import App from './App';        // This automatically resolves to App.tsx with TypeScript
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);

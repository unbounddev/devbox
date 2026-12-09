export function vscodeIcon(name, light){
    if (light){
        return `https://raw.githubusercontent.com/microsoft/vscode-icons/master/icons/light/${name}.svg?sanitize=true`
    }
    return `https://raw.githubusercontent.com/microsoft/vscode-icons/master/icons/dark/${name}.svg?sanitize=true`
}
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('ninjaDesktop',{
  quit:()=>ipcRenderer.send('quit'),
  setFullscreen:v=>ipcRenderer.send('set-fullscreen',v===true),
  onFullscreen:f=>ipcRenderer.on('fullscreen',(e,v)=>f(v===true))
});

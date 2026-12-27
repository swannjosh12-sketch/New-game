// Desktop shell: serves the bundled game from app:// and owns the window.
const {app,BrowserWindow,Menu,ipcMain,net,protocol,session}=require('electron');
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');

const ROOT=path.join(__dirname,'app'),HOME='app://game/index.html';
// The game only ever talks to the PeerJS matchmaking server; matches run over WebRTC.
const CSP="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' https://0.peerjs.com wss://0.peerjs.com; object-src 'none'; base-uri 'none'; frame-src 'none'";

protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
app.commandLine.appendSwitch('force_high_performance_gpu');

const prefFile=()=>path.join(app.getPath('userData'),'window.json');
const prefs={fullscreen:true};
const savePrefs=()=>{try{fs.writeFileSync(prefFile(),JSON.stringify(prefs))}catch(e){}};

let win=null;
const setFull=v=>{if(win)win.setFullScreen(v)};
const create=()=>{
  win=new BrowserWindow({width:1280,height:720,minWidth:800,minHeight:540,backgroundColor:'#0f0c1f',title:'Ninja standoff',icon:path.join(__dirname,'icon.png'),fullscreen:prefs.fullscreen,show:false,
    // Keep running when covered: this player may be hosting the round for everyone else.
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,spellcheck:false,backgroundThrottling:false}});
  win.once('ready-to-show',()=>win.show());
  const wc=win.webContents;
  wc.on('will-navigate',e=>e.preventDefault());
  wc.setWindowOpenHandler(()=>({action:'deny'}));
  wc.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&!i.isAutoRepeat&&(i.key==='F11'||(i.alt&&i.key==='Enter'))){e.preventDefault();setFull(!win.isFullScreen())}});
  const tell=()=>{prefs.fullscreen=win.isFullScreen();savePrefs();wc.send('fullscreen',prefs.fullscreen)};
  win.on('enter-full-screen',tell);win.on('leave-full-screen',tell);
  wc.on('did-finish-load',()=>wc.send('fullscreen',win.isFullScreen()));
  win.on('closed',()=>win=null);
  win.loadURL(HOME);
};

if(!app.requestSingleInstanceLock())app.quit();
else{
  app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
  app.on('window-all-closed',()=>app.quit());
  app.whenReady().then(()=>{
    try{prefs.fullscreen=JSON.parse(fs.readFileSync(prefFile(),'utf8')).fullscreen!==false}catch(e){}
    Menu.setApplicationMenu(null);
    protocol.handle('app',async q=>{
      const u=new URL(q.url),f=path.normalize(path.join(ROOT,decodeURIComponent(u.pathname)));
      if(u.host!=='game'||!f.startsWith(ROOT+path.sep)||!fs.existsSync(f))return new Response('Not found',{status:404});
      const r=await net.fetch(pathToFileURL(f).toString()),h=new Headers(r.headers);
      h.set('Content-Security-Policy',CSP);
      return new Response(r.body,{status:r.status,headers:h});
    });
    const allow=['pointerLock','fullscreen','clipboard-sanitized-write'];
    session.defaultSession.setPermissionRequestHandler((wc,p,done)=>done(allow.includes(p)));
    session.defaultSession.setPermissionCheckHandler((wc,p)=>allow.includes(p));
    ipcMain.on('quit',()=>app.quit());
    ipcMain.on('set-fullscreen',(e,v)=>setFull(v===true));
    create();
  });
}

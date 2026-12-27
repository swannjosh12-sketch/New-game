// node build.js win32|linux  ->  dist/Ninja standoff-<platform>-x64/
require('./prepare.js');
const path=require('path'),platform=process.argv[2]||'win32';
(async()=>{
  const {packager}=await import('@electron/packager');
  const out=await packager({dir:__dirname,out:path.join(__dirname,'dist'),platform,arch:'x64',overwrite:true,asar:true,prune:true,
    icon:path.join(__dirname,'icon.ico'),ignore:[/^\/dist/,/^\/(prepare|build)\.js$/,/^\/\.gitignore$/,/^\/icon\.ico$/],
    win32metadata:{FileDescription:'Ninja standoff',ProductName:'Ninja standoff'}});
  console.log('Built',out.join(', '));
})().catch(e=>{console.error(e);process.exit(1)});

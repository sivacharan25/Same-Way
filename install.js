(()=>{
  let pending=null;
  const standalone=matchMedia('(display-mode: standalone)');
  let installed=standalone.matches;
  function update(){
    document.documentElement.classList.toggle('sw-installed',installed);
    const button=document.querySelector('#install-now'),status=document.querySelector('#install-status');
    if(!button||!status)return;
    button.hidden=!pending||installed;
    status.textContent=installed?'SameWay is installed. Open it from your apps.':
      !window.isSecureContext?'Open the HTTPS website in Chrome to install.':
      pending?'Chrome will ask you to confirm installation.':
      'Open this page in Chrome and follow the steps below. If already installed, open SameWay from your apps.';
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e;update();});
  window.addEventListener('appinstalled',()=>{installed=true;pending=null;update();});
  document.addEventListener('DOMContentLoaded',()=>{
    update();
    document.querySelector('#install-now')?.addEventListener('click',async()=>{
      const prompt=pending;
      if(!prompt)return;
      pending=null;update();
      try{await prompt.prompt();await prompt.userChoice;}catch{update();}
    });
    if(window.isSecureContext&&'serviceWorker' in navigator)
      navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
  });
})();

(function(){
  let toastTimer;

  function ensureToast(){
    let toast = document.getElementById("copyToast");
    if(!toast){
      toast = document.createElement("div");
      toast.id = "copyToast";
      toast.className = "toast";
      toast.setAttribute("role","status");
      toast.setAttribute("aria-live","polite");
      document.body.appendChild(toast);
    }
    return toast;
  }

  window.showToast = function(message){
    const toast = ensureToast();
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>toast.classList.remove("show"),1500);
  };

  async function writeClipboard(text){
    if(navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(text);
      return;
    }
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }

  window.copyCommand = async function(){
    const output = document.getElementById("output");
    const text = output ? output.textContent.trim() : "";
    if(!text){
      showToast("先にコマンドを生成してください");
      return;
    }

    try{
      await writeClipboard(text);
      const button = document.activeElement;
      if(button && button.classList && button.classList.contains("copy-btn")){
        const original = button.textContent;
        button.textContent = "コピー済み ✓";
        setTimeout(()=>button.textContent = original,1200);
      }
      showToast("コマンドをコピーしました");
    }catch(e){
      showToast("コピーできませんでした");
    }
  };
})();
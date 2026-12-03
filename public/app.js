'use strict';
const button=document.getElementById('share');
const status=document.getElementById('status');
if(button&&status){let timer;const announce=(message)=>{status.textContent=message;clearTimeout(timer);timer=setTimeout(()=>{status.textContent=''},4500)};button.addEventListener('click',async()=>{const url=location.origin+'/';try{if(navigator.share){await navigator.share({title:'Tân Đô | Hưng Phát',text:'Danh thiếp điện tử Tân Đô',url});return}if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);announce('Đã sao chép liên kết danh thiếp.');return}announce('Hãy sao chép địa chỉ trên thanh trình duyệt.')}catch(error){if(error?.name!=='AbortError')announce('Không thể chia sẻ. Hãy sao chép địa chỉ trên thanh trình duyệt.')}})}

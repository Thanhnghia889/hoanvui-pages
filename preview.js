const captions={
 home:'Trang chủ giới thiệu ba sàn, cách lấy link và các bước ghi nhận đơn.',
 library:'Bản trên máy tìm link giới thiệu theo đúng sản phẩm. Thư viện cho phép tìm lại link gốc đã lưu theo sàn, thời gian và trạng thái.',
 orders:'Mục đơn hàng giải thích khi nào một giao dịch được ghi nhận. Chỉ lưu link chưa tạo ra đơn hàng.',
 wallet:'Mục tiền hoàn hiển thị trạng thái từng sàn. Shopee và TikTok Shop đang thiết lập, Lazada chỉ lưu link. Chi trả thật chưa mở.'
}
const phone=matchMedia('(max-width: 720px)')
const links=Array.from(document.querySelectorAll('nav a'))
const picture=document.querySelector('picture')
function change(){
 const active=links.find(a=>a.hash===location.hash)||links[0]
 const key=active.hash.slice(1)
 for(const link of links){
  if(link===active)link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
 document.querySelector('#summary').textContent=captions[key]
 picture.querySelector('source').srcset='./'+key+'-phone.png'
 const img=picture.querySelector('img')
 img.src='./'+key+'-wide.png'
 img.alt=active.textContent+' · Hoàn Vui'
 document.querySelector('figure a').href='./'+key+(phone.matches?'-phone':'-wide')+'.png'
}
addEventListener('hashchange',change)
phone.addEventListener('change',change)
change()

// البحث عن الكتب
const searchInput=document.getElementById("bookSearch");
if(searchInput){
 const cards=document.querySelectorAll(".book-card");
 const empty=document.getElementById("noBooksMessage");
 searchInput.addEventListener("input",()=>{
  const q=searchInput.value.trim().toLowerCase(); let count=0;
  cards.forEach(card=>{const text=(card.dataset.search||card.textContent).toLowerCase();card.hidden=!text.includes(q);if(!card.hidden)count++;});
  empty.hidden=count!==0;
 });
}
// التحقق من نموذج الطلب
const orderForm=document.getElementById("orderForm");
if(orderForm)orderForm.addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("customerName").value.trim();
 const email=document.getElementById("customerEmail").value.trim();
 const book=document.getElementById("bookChoice").value;
 const agree=document.getElementById("agree").checked;
 const delivery=document.querySelector('input[name="delivery"]:checked');
 const ne=document.getElementById("nameError"),ee=document.getElementById("emailError"),msg=document.getElementById("orderMessage");
 ne.textContent="";ee.textContent="";msg.textContent="";let valid=true;
 if(name.length<3){ne.textContent="يرجى كتابة اسم صحيح لا يقل عن 3 أحرف.";valid=false;}
 if(!email.includes("@")||!email.includes(".")){ee.textContent="يرجى كتابة بريد إلكتروني صحيح.";valid=false;}
 if(!book||!delivery||!agree){msg.textContent="يرجى اختيار الكتاب وطريقة الاستلام والموافقة على صحة البيانات.";valid=false;}
 if(valid){msg.textContent="تم تسجيل طلبك بنجاح. شكراً لاستخدامك مكتبتنا.";orderForm.reset();}
});
// نموذج التواصل
const contactForm=document.getElementById("contactForm");
if(contactForm)contactForm.addEventListener("submit",e=>{
 e.preventDefault();const feedback=document.getElementById("contactFeedback");
 const name=document.getElementById("contactName").value.trim(),message=document.getElementById("contactMessage").value.trim();
 if(!name||message.length<5)feedback.textContent="يرجى كتابة الاسم ورسالة لا تقل عن 5 أحرف.";
 else{feedback.textContent="تم تجهيز رسالتك بنجاح. شكراً لتواصلك.";contactForm.reset();}
});
// تبديل غلاف الكتاب في الصفحة الرئيسية
const homeBook=document.getElementById("homeBook");
if(homeBook){let n=Number(sessionStorage.getItem("homeBookNumber"))||1;if(sessionStorage.getItem("changeHomeBook")==="yes"){n=n%4+1;sessionStorage.setItem("homeBookNumber",n);sessionStorage.removeItem("changeHomeBook");}homeBook.src="images/books/book-"+n+".svg";document.querySelectorAll("a[href]").forEach(a=>a.addEventListener("click",()=>{if(!a.getAttribute("href").includes("index.html"))sessionStorage.setItem("changeHomeBook","yes");}));}

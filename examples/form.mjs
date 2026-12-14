const form=document.getElementById('demo');
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 const data=new FormData(form);
 document.getElementById('result').textContent='Demo accepted: '+data.get('name')+' ('+data.get('topic')+'). No data sent.';
});

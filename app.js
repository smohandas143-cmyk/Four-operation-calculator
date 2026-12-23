function add(x,y){return x+y;}
function subtract(x,y){return x-y;}
function multiply(x,y){return x*y;}
function divide(x,y){return x/y;}

document.getElementById('operations').onclick=e=>{
  const op=e.target.dataset.op;
  if(!op)return;
  const a=document.getElementById('a').value,b=document.getElementById('b').value;
  const output=document.getElementById('result');
  const x=Number(a),y=Number(b);
  if(a.trim()===''||b.trim()===''||!Number.isFinite(x)||!Number.isFinite(y)){
    output.textContent='Please enter a valid number in both boxes.';
    return;
  }
  if(op==='/'&&y===0){
    output.textContent='Cannot divide by zero.';
    return;
  }
  let result;
  switch(op){
    case '+':result=add(x,y);break;
    case '-':result=subtract(x,y);break;
    case '*':result=multiply(x,y);break;
    case '/':result=divide(x,y);break;
  }
  output.textContent=Number.isFinite(result)?'Result: '+result:'The result is too large.';
};

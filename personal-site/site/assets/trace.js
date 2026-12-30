const controls = document.querySelectorAll('[data-trace]')
const outputs = document.querySelectorAll('[data-run]')
for(const button of controls){
  button.addEventListener('click',()=>{
    for(const other of controls) other.setAttribute('aria-pressed',String(button===other))
    for(const el of outputs) el.hidden=el.dataset.run!==button.dataset.trace
  })
}

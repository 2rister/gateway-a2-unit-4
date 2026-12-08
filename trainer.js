const paper = document.querySelector('#paper');
const nav = document.querySelector('nav');
const statusBox = document.querySelector('#status');
const result = document.querySelector('#result');
const storageKey = 'travel-journal-unit4-v2.1';
let progress = {};
try { progress = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
let current = 0;
const key = (s,g,q) => [s,g,q].join('-');
const normal = value => String(value || '').toLowerCase().trim().replace(/[’‘ʼ]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
const matches = (value, answers) => answers.split('|').some(answer => normal(value) === normal(answer));
function save() { try { localStorage.setItem(storageKey,JSON.stringify(progress)); } catch {} }
function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function totals(sectionIndex) {
  let total=0, correct=0, answered=0;
  sections.forEach((section,s) => {
    if (sectionIndex !== undefined && sectionIndex !== s) return;
    section.groups.forEach((group,g) => group.rows.forEach((row,q) => {
      const item=progress[key(s,g,q)];
      total++;
      if (normal(item?.value)) answered++;
      if (item?.checked && matches(item.value,row[1])) correct++;
    }));
  });
  return {total, correct, answered};
}
function summary() {
  const all=totals();
  statusBox.replaceChildren(element('span','Заполнено '+all.answered+' из '+all.total),element('strong','Зачтено '+all.correct+' / '+all.total));
}
function feedback(node,item,row) {
  node.textContent='';
  if (!item?.checked) return;
  const ok=matches(item.value,row[1]);
  node.className='feedback'+(ok?' ok':'');
  if (ok) node.textContent='✓ Верно';
  else if (!normal(item.value)) node.textContent='Пропуск. Введи или выбери ответ.';
  else node.textContent='Правильный ответ: '+row[1].split('|')[0]+'. '+row[2];
}
function question(group,g,row,q) {
  const id=key(current,g,q);
  const item=progress[id] || {};
  const field=element('div',undefined,'item');
  const prompt=element('div',undefined,'prompt');
  prompt.id='p'+id;
  prompt.lang='en';
  prompt.append(element('span',String(q+1).padStart(2,'0'),'number'));
  const [before,mark,after]=row[0].split(/\[([^\]]+)\]/);
  prompt.append(before);
  if(mark) prompt.append(element('mark',mark),after);
  const note=element('p','','feedback');
  function change(value) {
    progress[id]={value,checked:false};
    feedback(note,progress[id],row);
    save();summary();result.replaceChildren();
  }
  field.append(prompt);
  if (row[3]) {
    const choices=element('div',undefined,'choices');
    choices.setAttribute('role','radiogroup');
    choices.setAttribute('aria-labelledby',prompt.id);
    row[3].split('|').forEach(value=>{
      const label=element('label');
      const radio=element('input');
      radio.type='radio';radio.name=id;radio.value=value;radio.checked=item.value===value;
      radio.onchange=()=>change(value);
      label.append(radio,value);choices.append(label);
    });
    field.append(choices);
  } else {
    const control=element(group.choices?'select':'input');
    if(group.choices) {
      control.add(new Option('Выбери событие',''));
      group.choices.forEach(value=>control.add(new Option(value,value)));
      control.onchange=()=>change(control.value);
    } else {
      control.type='text';control.spellcheck=false;control.autocomplete='off';control.placeholder='Твой ответ';control.oninput=()=>change(control.value);
    }
    control.setAttribute('aria-labelledby',prompt.id);control.value=item.value || '';field.append(control);
  }
  feedback(note,item,row);field.append(note);
  return field;
}
function button(label, cls, action) {
  const b=element('button',label,cls);b.type='button';b.onclick=action;return b;
}
function checkSection() {
  sections[current].groups.forEach((group,g)=>group.rows.forEach((row,q)=>{
    const id=key(current,g,q);
    progress[id]={value:progress[id]?.value || '',checked:true};
  }));
  save();render();
  const t=totals(current);
  result.textContent=sections[current].name+' — '+t.correct+' / '+t.total+'. '+(t.correct===t.total?'Все ответы верны.':'Пояснения и пропуски отмечены рядом с ответами. Можно исправить их и проверить ещё раз.');
  result.scrollIntoView({block:'nearest'});
}
function openSection(index) {
  current=index;result.replaceChildren();render();nav.scrollIntoView({block:'start'});
}
function render() {
  const section=sections[current];
  nav.replaceChildren();sections.forEach((s,i)=>{
    const b=button(s.name,'',()=>openSection(i));
    if(i===current)b.setAttribute('aria-current','page');nav.append(b);
  });
  paper.replaceChildren(element('h2',section.title));
  section.groups.forEach((group,g)=>{
    const block=element('div',undefined,'group');
    block.append(element('h3',group.title),element('p',group.instruction,'instruction'));
    if(group.bank)block.append(element('p',group.bank,'bank'));
    if(group.passage){
      const passage=element('div',undefined,'passage');passage.lang='en';
      group.passage.forEach(text=>passage.append(element('p',text)));block.append(passage);
    }
    group.rows.forEach((row,q)=>block.append(question(group,g,row,q)));paper.append(block);
  });
  const actions=element('div',undefined,'actions');
  actions.append(button('Проверить раздел','primary',checkSection));
  if(current<sections.length-1)actions.append(button('Следующий раздел →','secondary',()=>openSection(current+1)));
  else actions.append(button('Итог по разделам','secondary',()=>{
    result.replaceChildren(element('strong','Зачтено '+totals().correct+' из '+totals().total));
    sections.forEach((section,i)=>{const t=totals(i);result.append(element('div',section.name+' · '+t.correct+' / '+t.total));});
    result.append(element('p','В итог входят проверенные ответы.'),button('Начать заново','secondary',()=>{
      if(confirm('Очистить ответы и начать новую попытку?')){progress={};save();openSection(0);}
    }));result.scrollIntoView({block:'nearest'});
  }));
  paper.append(actions);summary();
}
render();

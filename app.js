const documents = {
 ejecutivo: { title: 'CV Ejecutivo', description: 'Perfil profesional, especializaciones, trayectoria, logros destacados, formación e idiomas.', pages: 2 },
 integral: { title: 'CV Integral', description: 'Trayectoria profesional detallada, responsabilidades, proyectos institucionales, formación y referencias actualizadas.', pages: 8 },
 anexo: { title: 'Anexo de competencias tecnológicas', description: 'Inventario de 16 especialidades tecnológicas, organizado por categorías y niveles de dominio.', pages: 11 }
};
function render() {
 const key = location.hash.slice(1); const doc = documents[key];
 document.querySelector('#home-view').hidden = Boolean(doc);
 document.querySelector('#document-view').hidden = !doc;
 document.querySelector('#breadcrumb').textContent = doc ? doc.title : 'Vista general';
 document.title = `${doc ? doc.title : 'Perfil profesional'} · Jose Adalberto Diaz Acosta`;
 document.querySelectorAll('[data-view]').forEach(a => { const active = a.dataset.view === (doc ? key : 'inicio'); a.classList.toggle('active',active); if(active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
 document.querySelectorAll('.reader-tabs a').forEach(a=>{const active = a.hash === location.hash; a.classList.toggle('selected',active); if(active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');});
 if(doc) {
  document.querySelector('#document-title').textContent=doc.title;
  document.querySelector('#document-description').textContent=doc.description;
  const file=window.CV_FILES[key]; const reader=document.querySelector('#reader'); reader.replaceChildren();
  document.querySelector('#file-actions').hidden=!file;
  if(file) {
   document.querySelector('#open-pdf').href=file; document.querySelector('#download-pdf').href=file;
   const pages=window.CV_PAGES?.[key];
   if(pages) { pages.forEach((page,index)=>{const section=document.createElement('section');section.className='document-page';const caption=document.createElement('p');caption.className='page-caption';caption.textContent=`Página ${index+1} de ${pages.length}`;const img=document.createElement('img');img.src=page.image;img.alt=`${doc.title}, página ${index+1}. Texto disponible debajo de la imagen.`;img.width=page.width;img.height=page.height;img.loading=index?'lazy':'eager';const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Leer texto de esta página';const text=document.createElement('div');text.className='page-text';text.textContent=page.text;details.append(summary,text);section.append(caption,img,details);reader.append(section);}); }
   else {const iframe=document.createElement('iframe');iframe.title=doc.title;iframe.src=file+'#view=FitH';reader.append(iframe);}
  }
  else { const empty=document.createElement('div'); empty.className='empty-document'; const icon=document.createElement('div'); icon.className='empty-icon'; icon.textContent='▤'; const title=document.createElement('h2'); title.textContent='Documento pendiente de incorporar'; const text=document.createElement('p'); text.textContent=`El ${doc.title} tiene ${doc.pages} páginas. Su archivo PDF aún no se ha incorporado a este portafolio.`; empty.append(icon,title,text); reader.append(empty); }
 }
 window.scrollTo({top:0,behavior:'instant'});
}
const themeButton=document.querySelector('#theme');
function setTheme(dark) { document.documentElement.dataset.theme=dark?'dark':'light'; themeButton.setAttribute('aria-label',dark?'Activar tema claro':'Activar tema oscuro'); themeButton.setAttribute('aria-pressed',String(dark)); }
try {setTheme(localStorage.getItem('cv-theme')==='dark');} catch {setTheme(false);}
themeButton.addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';setTheme(dark);try{localStorage.setItem('cv-theme',dark?'dark':'light');}catch{}});
window.addEventListener('hashchange',render); render();

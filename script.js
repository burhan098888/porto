const API = 'https://berita-indo-api-next.vercel.app/api';

// Nav order matches design exactly
const NAVS = [
  {key:'beranda',label:'Beranda'},
  {key:'terbaru',label:'Terbaru'},
  {key:'hiburan',label:'Hiburan'},
  {key:'gayahidup',label:'Gaya Hidup'},
  {key:'olahraga',label:'Olahraga'},
  {key:'nasional',label:'Nasional'},
  {key:'internasional',label:'Internasional'},
];
const LABELS = {terbaru:'Terbaru',nasional:'Nasional',internasional:'Internasional',ekonomi:'Ekonomi',olahraga:'Olahraga',teknologi:'Teknologi',hiburan:'Hiburan',gayahidup:'Gaya Hidup',beranda:'Beranda',politik:'Politik',kesehatan:'Kesehatan',otomotif:'Otomotif'};
const FOOTER_CATS = ['beranda','kesehatan','otomotif','politik','olahraga','nasional','internasional'];

let currentCat = 'terbaru';
let allArts = [], filtArts = [], curPage = 1;
const PER = 8; // 2 rows × 4 cols

/* ── BUILD NAV ── */
function buildNav() {
  const nav = document.getElementById('main-nav');
  const fl = document.getElementById('footer-links');
  NAVS.forEach(n => {
    const a = document.createElement('a');
    a.textContent = n.label; a.href = '#';
    a.onclick = e => { e.preventDefault(); n.key==='beranda'?showHome():switchCat(n.key); };
    nav.appendChild(a);
  });
  FOOTER_CATS.forEach(c => {
    const li = document.createElement('li'), a = document.createElement('a');
    a.href='#'; a.textContent = LABELS[c]||c; a.onclick = e=>{e.preventDefault();c==='beranda'?showHome():switchCat(c);};
    li.appendChild(a); fl.appendChild(li);
  });
  setActiveNav('terbaru');
}

function setActiveNav(cat) {
  const label = LABELS[cat]||cat;
  document.querySelectorAll('#main-nav a').forEach(a => a.classList.toggle('active', a.textContent===label));
}

/* ── FETCH ── */
async function fetchArts(cat) {
  try {
    const r = await fetch(`${API}/${cat}`);
    if (!r.ok) throw new Error();
    const j = await r.json();
    return (j.data||j||[]).filter(a=>a&&a.title);
  } catch { return mock(cat); }
}

function mock(cat) {
  const t = [
    'Pj. Gubernur Adhy Tekankan Pelayanan Berkualitas saat Sharing Session di RSUD Dr. Soetomo',
    'Flypass Bonanza dan Heli Bell 505 Warnai Tupdik dan Wing Day 11 Perwira Penerbang TNI AL',
    'Perwira Penerbangan TNI AL Raih Gelar "Double Degree" di PSL Université Paris',
    'Bank Jatim QRIS Ramadan Vaganza Resmi Dibuka Selama Sepekan',
    'PLN Sukses Lakukan Pemeliharaan Off 2 tahunan PMT GISTET 500KV Gresik',
    'Bantu Pertahanan di Indonesia, Profesor ITS Ciptakan Bahan Antiradar',
    'BKD Jatim Bersama BNN Gelar Tes Narkoba Bagi Pegawai Non ASN',
    'Bank Indonesia Prediksi Ekonomi Jatim 2024 Tumbuh Lebih Tinggi',
    'Kenapa Eks Jenderal Israel Kritik Cara IDF Bebaskan 4 Sandera Hamas?',
    'Daftar 6 Lahan Tambang Jatah Ormas Agama, NU Dapat Bekas Grup Bakrie',
    'Kementerian BUMN Mulai Uji Coba Pegawai Kerja 4 Hari Sepekan',
    'Respons PSSI Soal Opsi Pindah dari GBK jika Lolos Babak 3 Kualifikasi',
    'Perkembangan Teknologi AI di Indonesia Semakin Pesat',
    'Produk UMKM Indonesia Tembus Pasar Global',
    'Kebijakan Energi Terbarukan Makin Diperkuat Pemerintah',
    'Festival Seni Budaya Nasional Resmi Digelar',
    'Turnamen Olahraga Antar Provinsi Berlangsung Meriah',
    'Inovasi Pendidikan Digital Menjangkau Daerah Terpencil',
  ];
  return t.map((title,i)=>({
    title, link:'#',
    isoDate: new Date(Date.now()-i*7200000).toISOString(),
    pubDate:'22 Jan 2024',
    category:cat,
    contentSnippet:'Jakarta, CNN Indonesia -- '+title+'. Ini merupakan berita penting yang terus kami pantau. Perkembangan situasi akan terus diupdate secara berkala untuk memberikan informasi terkini dan terpercaya kepada masyarakat Indonesia.',
    enclosure:{url:`https://picsum.photos/seed/${cat}${i+1}/400/300`}
  }));
}

/* ── RENDER HERO ── */
function renderHero(arts) {
  const box = document.getElementById('hero-box');
  const items = arts.slice(0,5);
  let idx = 0;
  window._hItems = items;
  window._hIdx = idx;

  function draw(i) {
    window._hIdx = i;
    const a = items[i];
    const img = getImg(a);
    box.innerHTML = `
      <div class="hero-slide">
        <div class="hero-left">
          <div>
            <div class="hero-title">${a.title}</div>
            <div class="hero-desc">${(a.contentSnippet||'').slice(0,200)}${(a.contentSnippet||'').length>200?'…':''}</div>
            <div class="hero-date">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="2" width="10" height="9" rx="1.5" stroke="#9CA3AF" stroke-width="1.2"/><path d="M1 5h10M4 1v2M8 1v2" stroke="#9CA3AF" stroke-width="1.2" stroke-linecap="round"/></svg>
              ${fmtDate(a.isoDate||a.pubDate)}
            </div>
            <span class="hero-read" onclick="openArt(${i},'hero')">
              Baca Selengkapnya
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5h8M6.5 2.5l3 3-3 3" stroke="#2563EB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </div>
        </div>
        <div class="hero-right">
          ${img?`<img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentNode.style.background='#dbeafe'" />`:`<div style="width:100%;height:100%;background:linear-gradient(135deg,#dbeafe,#bfdbfe);display:flex;align-items:center;justify-content:center;font-size:48px;">📰</div>`}
        </div>
      </div>
      <div class="hero-nav-bar">
        <button onclick="goH(${i-1})" ${i===0?'disabled':''}>‹</button>
        <div class="hero-nav-txt"><b>${i+1}</b> dari <b>${items.length}</b></div>
        <button onclick="goH(${i+1})" ${i===items.length-1?'disabled':''}>›</button>
      </div>`;
  }

  window.goH = i => { if(i>=0&&i<items.length) draw(i); };
  draw(0);
  clearInterval(window._ht);
  window._ht = setInterval(()=>{ draw((window._hIdx+1)%items.length); },6000);
}

/* ── RENDER POPULAR ── */
function renderPopular(arts) {
  const g = document.getElementById('pop-grid');
  g.innerHTML = '';
  arts.slice(0,3).forEach((a,i) => {
    const img = getImg(a);
    const el = document.createElement('div');
    el.className='pop-card'; el.onclick=()=>openArt(i,'pop');
    el.innerHTML=`
      <div class="pop-num">${i+1}</div>
      ${img?`<img class="pop-thumb" src="${img}" alt="" onerror="this.style.background='#dbeafe'" />`:`<div class="pop-thumb" style="background:linear-gradient(135deg,#dbeafe,#bfdbfe);"></div>`}
      <div class="pop-body">
        <div class="pop-cat">${LABELS[currentCat]||currentCat}</div>
        <div class="pop-title">${a.title}</div>
        <div class="pop-date">${fmtShort(a.isoDate||a.pubDate)}</div>
      </div>`;
    g.appendChild(el);
  });
}

/* ── RENDER REKO ── */
function renderReko(arts, page) {
  const g = document.getElementById('reko-grid');
  const start=(page-1)*PER;
  const slice=arts.slice(start,start+PER);
  if(!slice.length){g.innerHTML='<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px 0;">Tidak ada berita ditemukan.</p>';document.getElementById('pagi-wrap').style.display='none';return;}
  g.innerHTML=slice.map((a,i)=>{
    const img=getImg(a);
    return `<div class="reko-card" onclick="openArt(${start+i},'grid')">
      <div class="reko-img-wrap">${img?`<img src="${img}" alt="" loading="lazy" onerror="this.parentNode.innerHTML='<div class=\\'reko-img-ph\\'>📰</div>'" />`:`<div class="reko-img-ph">📰</div>`}</div>
      <div class="reko-body">
        <div class="reko-cat">${LABELS[currentCat]||currentCat}</div>
        <div class="reko-title">${a.title}</div>
        <div class="reko-date">${LABELS[currentCat]||currentCat} · ${fmtShort(a.isoDate||a.pubDate)}</div>
      </div>
    </div>`;
  }).join('');
  renderPagi(arts.length, page);
}

/* ── PAGINATION ── */
function renderPagi(total, page) {
  const wrap=document.getElementById('pagi-wrap');
  const info=document.getElementById('pagi-info');
  const btns=document.getElementById('pagi-btns');
  const pages=Math.ceil(total/PER);
  const s=(page-1)*PER+1, e=Math.min(page*PER,total);
  if(pages<=1){wrap.style.display='none';return;}
  wrap.style.display='flex';
  info.textContent=`Showing ${s} to ${e} of ${total} results`;
  let h=`<button class="pg" onclick="goPage(${page-1})" ${page===1?'disabled':''}>« Previous</button>`;
  for(let p=1;p<=pages;p++){
    if(p===1||p===pages||Math.abs(p-page)<=1) h+=`<button class="pg${p===page?' active':''}" onclick="goPage(${p})">${p}</button>`;
    else if(Math.abs(p-page)===2) h+=`<span class="pg-sep">...</span>`;
  }
  h+=`<button class="pg" onclick="goPage(${page+1})" ${page===pages?'disabled':''}>Next »</button>`;
  btns.innerHTML=h;
}
window.goPage=p=>{curPage=p;renderReko(filtArts,p);document.querySelector('.reko-section').scrollIntoView({behavior:'smooth'});};

/* ── SWITCH CAT ── */
async function switchCat(cat) {
  currentCat=cat; curPage=1;
  document.getElementById('search-input').value='';
  setActiveNav(cat); showHome();
  document.getElementById('reko-grid').innerHTML=Array(8).fill(`<div class="sk" style="height:210px;"></div>`).join('');
  document.getElementById('pop-grid').innerHTML=Array(3).fill(`<div class="sk" style="height:88px;"></div>`).join('');
  document.getElementById('pagi-wrap').style.display='none';
  const arts=await fetchArts(cat);
  allArts=arts; filtArts=arts;
  renderHero(arts); renderPopular(arts); renderReko(arts,1);
}

/* ── SEARCH ── */
let _st;
function handleSearch(v){
  clearTimeout(_st);
  _st=setTimeout(()=>{
    const q=v.trim().toLowerCase();
    filtArts=q?allArts.filter(a=>a.title.toLowerCase().includes(q)||(a.contentSnippet||'').toLowerCase().includes(q)):allArts;
    curPage=1; renderReko(filtArts,1);
  },280);
}

/* ── OPEN ARTICLE ── */
function openArt(idx, src) {
  let a;
  if(src==='hero') a=(window._hItems||allArts)[idx];
  else if(src==='pop') a=allArts[idx];
  else a=filtArts[(curPage-1)*PER+idx]||filtArts[idx];
  if(!a) return;
  const img=getImg(a);
  const body=a.content||a.contentSnippet||'Baca selengkapnya di sumber asli berita.';

  document.getElementById('detail-main').innerHTML=`
    <span class="back-btn" onclick="showHome()">← Kembali ke Beranda</span>
    <div class="breadcrumb">Beranda › <span>${LABELS[currentCat]||currentCat}</span> › Detail</div>
    <div class="art-cat">${LABELS[currentCat]||currentCat}</div>
    <h1 class="art-title">${a.title}</h1>
    <div class="art-meta">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="2" width="10" height="9" rx="1.5" stroke="#9CA3AF" stroke-width="1.2"/><path d="M1 5h10M4 1v2M8 1v2" stroke="#9CA3AF" stroke-width="1.2" stroke-linecap="round"/></svg>
      ${fmtDate(a.isoDate||a.pubDate)}
      ${a.link&&a.link!=='#'?`<a href="${a.link}" target="_blank" style="color:var(--blue);font-weight:600;font-size:12px;">Lihat Sumber ↗</a>`:''}
    </div>
    ${img?`<img class="art-img" src="${img}" alt="" onerror="this.style.display='none'" />`:''}
    <div class="art-body">${body.split('\n').filter(Boolean).map(p=>`<p>${p}</p>`).join('')||`<p>${body}</p>`}</div>
    <div class="cmt-section">
      <div class="cmt-title">Komentar</div>
      <div class="cmt-box">
        <textarea class="cmt-textarea" placeholder="Apa yang ingin anda tanyakan?"></textarea>
        <div class="cmt-footer"><span class="cmt-count">0/50</span><button class="cmt-send">Kirim</button></div>
      </div>
      <div class="cmt-item"><div class="cmt-author">UJANG YUSMEIDI S.P., M.Agr.</div><div class="cmt-date">28 Mar 2024 11:15</div><div class="cmt-text">Mohon maaf, apakah sertifikatnya sudah tidak dapat diunduh? Karena saya mau download ada konfirmasi bahwa TOTP aktivasi salah. Bagaimana ya solusinya?</div><div class="cmt-reply">Balas</div></div>
      <div class="cmt-item"><div class="cmt-author">DINA RIKHA RIYANAWATI, S.Pd</div><div class="cmt-date">28 Mar 2024 11:15</div><div class="cmt-text">saya mengunduh sertifikatnya kok juga belum bisa</div><div class="cmt-reply">Balas</div></div>
    </div>`;

  const rel=allArts.filter((_,i)=>i!==idx).slice(0,5);
  document.getElementById('detail-aside').innerHTML=`
    <div class="sidebar-box">
      <div class="sb-title">Berita Terpopuler</div>
      ${allArts.slice(0,3).map((r,i)=>{
        const ri=getImg(r);
        return `<div class="related-item" onclick="openArt(${allArts.indexOf(r)},'grid')">
          ${ri?`<img class="rel-thumb" src="${ri}" alt="" onerror="this.style.background='#dbeafe'" />`:`<div class="rel-thumb" style="background:#dbeafe;"></div>`}
          <div><div class="rel-cat">${LABELS[currentCat]||currentCat}</div><div class="rel-title">${r.title}</div><div class="rel-date">${fmtShort(r.isoDate||r.pubDate)}</div></div>
        </div>`;
      }).join('')}
    </div>
    <div class="sidebar-box">
      <div class="sb-title">Berita Terkait</div>
      ${rel.map(r=>{
        const ri=getImg(r);
        return `<div class="related-item" onclick="openArt(${allArts.indexOf(r)},'grid')">
          ${ri?`<img class="rel-thumb" src="${ri}" alt="" onerror="this.style.background='#dbeafe'" />`:`<div class="rel-thumb" style="background:#dbeafe;"></div>`}
          <div><div class="rel-cat">${LABELS[currentCat]||currentCat}</div><div class="rel-title">${r.title}</div><div class="rel-date">${fmtShort(r.isoDate||r.pubDate)}</div></div>
        </div>`;
      }).join('')}
    </div>`;

  document.getElementById('home-view').style.display='none';
  document.getElementById('detail-view').style.display='block';
  window.scrollTo({top:0,behavior:'smooth'});
}

function showHome(){
  document.getElementById('home-view').style.display='';
  document.getElementById('detail-view').style.display='none';
  window.scrollTo({top:0,behavior:'smooth'});
}

function getImg(a){ return (a.enclosure?.url)||a.image||a.thumbnail||a.imageUrl||null; }

function fmtDate(ds){
  if(!ds) return '';
  try{ return new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric'}).format(new Date(ds));}
  catch{return ds||'';}
}

function fmtShort(ds){
  if(!ds) return '';
  try{
    const d=new Date(ds);
    const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }catch{return ds||'';}
}

buildNav();
switchCat('terbaru');
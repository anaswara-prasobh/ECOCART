const products = [
  {id:1,name:'All-purpose Detergent',eco:'low',desc:'Conventional detergent with synthetic fragrance.',alternatives:[{name:'Eco Clean Plant-based Detergent',note:'Biodegradable, low-synthetic chemicals.'}]},
  {id:2,name:'Plastic Toothbrush',eco:'low',desc:'Single-use plastic toothbrush.',alternatives:[{name:'Bamboo Toothbrush',note:'Compostable handle.'}]},
  {id:3,name:'Reusable Glass Bottle',eco:'high',desc:'Durable, recyclable glass bottle.',alternatives:[{name:'Stainless Steel Bottle',note:'Long-lasting and recyclable.'}]},
  {id:4,name:'Shampoo (2-in-1)',eco:'medium',desc:'Contains some surfactants and preservatives.',alternatives:[{name:'Solid Shampoo Bar',note:'Low packaging and gentle formula.'}]},
  {id:5,name:'Paper Towels (Bleached)',eco:'medium',desc:'Wood-based, bleached paper towels.',alternatives:[{name:'Reusable Cloth Towels',note:'Washable and reduces waste.'}]},
  {id:6,name:'Organic Cotton T-Shirt',eco:'high',desc:'Made from certified organic cotton.',alternatives:[{name:'Hemp Blend Tee',note:'Lower water use than cotton.'}]}
]

function badgeClass(score){
  return score==='high' ? 'high' : score==='medium' ? 'medium' : 'low'
}

function badgeText(score){
  return score==='high' ? 'High' : score==='medium' ? 'Medium' : 'Low'
}

function renderProducts(list){
  const container = document.getElementById('products')
  if(!container) return
  container.innerHTML = ''
  if(list.length===0){ container.innerHTML = '<p style="color:#6b7280">No products found.</p>'; return }
  list.forEach(p=>{
    const card = document.createElement('article')
    card.className = 'product-card'
    card.innerHTML = `
      <header>
        <h4>${p.name}</h4>
        <div class="meta"><span class="badge ${badgeClass(p.eco)}">${badgeText(p.eco)}</span><span>${p.desc}</span></div>
      </header>
      <div>
        <button class="btn" data-id="${p.id}">View sustainable alternatives</button>
        <ul class="alt-list" id="alt-${p.id}" hidden>
          ${p.alternatives.map(a=>`<li><strong>${a.name}</strong> — ${a.note}</li>`).join('')}
        </ul>
      </div>
    `
    container.appendChild(card)
  })
}

document.addEventListener('DOMContentLoaded',()=>{
  const search = document.getElementById('search')
  const container = document.getElementById('products')
  
  if(container) {
    renderProducts(products)
    if(search) {
      search.addEventListener('input',e=>{
        const q = e.target.value.trim().toLowerCase()
        const filtered = products.filter(p=> (p.name+ ' ' + p.desc).toLowerCase().includes(q))
        renderProducts(filtered)
      })
    }
    
    container.addEventListener('click',e=>{
      const btn = e.target.closest('button')
      if(!btn) return
      const id = btn.dataset.id
      const list = document.getElementById('alt-'+id)
      if(list){
        const hidden = list.hasAttribute('hidden')
        if(hidden) list.removeAttribute('hidden')
        else list.setAttribute('hidden','')
        btn.textContent = hidden ? 'Hide alternatives' : 'View sustainable alternatives'
      }
    })
  }
})
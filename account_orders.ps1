$file = Join-Path (Get-Location) 'work\thread-and-crown\src.js'
$s = [IO.File]::ReadAllText($file)
$old = '<div id="booking-list"><p class="muted">Loading your bookings…</p></div><div id="owner-panel"></div>'
$new = '<div id="booking-list"><p class="muted">Loading your bookings…</p></div><div id="order-list"><p class="muted">Loading your orders…</p></div><div id="owner-panel"></div>'
$s = $s.Replace($old, $new)
$needle = "}if(user.email){try{const result=await api('/api/admin'"
$replacement = @'
}try{const orders=await api('/api/orders');accountContent.querySelector('#order-list').innerHTML=`<h3 class="account-subhead">Your crochet orders</h3>${orders.length?orders.map(o=>`<article class="booking-row"><div><b>${esc(o.product)}</b><span>Quantity ${esc(o.quantity)}${o.size?` · ${esc(o.size)}`:''}${o.colour?` · ${esc(o.colour)}`:''}</span><small class="status status-${esc(o.status)}">${esc(o.status)}</small>${o.notes?`<p>${esc(o.notes)}</p>`:''}</div></article>`).join(''):'<p class="muted">No crochet orders yet.</p>'}`}catch(err){accountContent.querySelector('#order-list').innerHTML=`<p class="form-msg">${esc(err.message)}</p>`}if(user.email){try{const result=await api('/api/admin'
'@
$s = $s.Replace($needle, $replacement)
[IO.File]::WriteAllText($file, $s, [Text.UTF8Encoding]::new($false))

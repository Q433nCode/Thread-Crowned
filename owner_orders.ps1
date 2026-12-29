$file = Join-Path (Get-Location) 'work\thread-and-crown\src.js'
$s = [IO.File]::ReadAllText($file)
$s = $s.Replace('renderOwner(result.bookings)', 'renderOwner(result.bookings,result.orders||[])')
$s = $s.Replace('function renderOwner(bookings){', 'function renderOwner(bookings,orders=[]){')
$needle = '<section class="owner-gallery"><h3 class="account-subhead">Our work photos</h3>'
$insert = @'
<div class="owner-heading"><div><p class="eyebrow">Customer orders</p><h3 class="account-subhead">Crochet requests</h3></div><span>${orders.length} total</span></div>${orders.length?orders.map(o=>`<article class="booking-row owner-booking"><div><b>${esc(o.product)} · ${esc(o.customer_name||o.customer_email||'Client')}</b><span>Qty ${esc(o.quantity)}${o.size?` · ${esc(o.size)}`:''}${o.colour?` · ${esc(o.colour)}`:''} · ${esc(o.phone||'')}</span><small class="status status-${esc(o.status)}">${esc(o.status)}</small>${o.notes?`<p>${esc(o.notes)}</p>`:''}</div><div class="owner-actions">${o.status==='pending'?`<button class="text-button" data-admin-kind="order" data-admin-status="confirmed" data-id="${esc(o.id)}">Confirm</button>`:''}<button class="text-button" data-admin-kind="order" data-admin-status="cancelled" data-id="${esc(o.id)}">${o.status==='pending'?'Decline':'Cancel'}</button></div></article>`).join(''):'<p class="muted">No crochet orders yet.</p>'}
'@
$s = $s.Replace($needle, $insert + $needle)
$s = $s.Replace('data-admin-status="confirmed" data-id="${esc(b.id)}"', 'data-admin-kind="booking" data-admin-status="confirmed" data-id="${esc(b.id)}"')
$s = $s.Replace('data-admin-status="cancelled" data-id="${esc(b.id)}"', 'data-admin-kind="booking" data-admin-status="cancelled" data-id="${esc(b.id)}"')
$s = $s.Replace('JSON.stringify({id:button.dataset.id,status:button.dataset.adminStatus})', 'JSON.stringify({id:button.dataset.id,status:button.dataset.adminStatus,kind:button.dataset.adminKind||"booking"})')
[IO.File]::WriteAllText($file, $s, [Text.UTF8Encoding]::new($false))

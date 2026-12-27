$site = Join-Path (Get-Location) 'work\thread-and-crown'
$file = Join-Path $site 'src.js'
$s = [IO.File]::ReadAllText($file)
$s = $s.Replace('Nails by Her', 'Thread & Crown').Replace('Nailsbyher', 'Thread & Crown').Replace('nbh_session','tc_session')
$s = $s.Replace('const allowedServices = ["Manicure", "Pedicure", "Extensions", "Other"];','const allowedServices = ["Knotless braids", "Box braids", "Cornrows", "Twists", "Other / not sure yet"];')
$s = $s.Replace('Choose a service, date, time and phone number.','Choose a braid style, date, time and phone number.')
$s = $s.Replace('That time is outside the studio opening hours.','That appointment time is not available. Please choose another time.')
$s = $s.Replace('Choose a date in the future.','Choose today or a future date.')
$s = $s.Replace('Your next little moment can start below.','Your next appointment request can start here.')
$s = $s.Replace('appointment requests','braiding appointment requests')
$s = $s.Replace('Nails by Her manicure','Thread & Crown handmade work')
$s = $s.Replace('e.g. Red floral manicure','e.g. Rose crochet tote')
$s = $s.Replace('JPG, PNG or WebP. Photos appear publicly on the website.','JPG, PNG or WebP. Uploaded work photos appear publicly on the website.')
$needle = "document.querySelector('#booking-form')?.addEventListener('submit',async e=>"
$insert = @'
document.querySelector('#order-form')?.addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,msg=form.querySelector('.form-msg'),data=Object.fromEntries(new FormData(form));if(!session?.access_token){msg.textContent='Sign in or create an account first. Your order details will stay here.';authMode='signin';showAccount();return}const button=form.querySelector('button[type=submit]');button.disabled=true;msg.textContent='Sending your order request…';try{await api('/api/orders',{method:'POST',body:JSON.stringify(data)});form.reset();msg.textContent='Order request received. We’ll contact you to confirm the price and timeframe.';if(!modal.hidden)await renderAccount()}catch(err){msg.textContent=err.message}finally{button.disabled=false}});
'@
$s = $s.Replace($needle, $insert + $needle)
[IO.File]::WriteAllText($file, $s, [Text.UTF8Encoding]::new($false))

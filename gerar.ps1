# Gera o user.css do tema Neon City: junta o user.base.css com as imagens da pasta assets
# embutidas (o Spicetify não copia a pasta assets para o Spotify).
# Para trocar as imagens: substitua assets\papel1.jpg / papel2.jpg e rode:
#   powershell -File gerar.ps1 ; spicetify apply
$t = $PSScriptRoot
$out = [IO.File]::ReadAllText("$t\user.base.css", [Text.Encoding]::UTF8) + "`n/* ===== Imagens embutidas (geradas pelo gerar.ps1, não editar) ===== */`n:root {`n"
foreach ($n in 'papel1','papel2') {
  $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes("$t\assets\$n.jpg"))
  $out += "  --nc-${n}: url(`"data:image/jpeg;base64,$b64`");`n"
}
$out += "}`n"
[IO.File]::WriteAllText("$t\user.css", $out, (New-Object Text.UTF8Encoding $false))
"user.css gerado ($([math]::Round((Get-Item "$t\user.css").Length/1KB)) KB)"

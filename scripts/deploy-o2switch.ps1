param(
  [switch]$Upload
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

Write-Host "`n[1/4] Build du frontend (Vite)..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "Echec du build frontend." }

Write-Host "`n[2/4] Execution des tests API backend..." -ForegroundColor Cyan
Push-Location (Join-Path $root "server")
npm test
if ($LASTEXITCODE -ne 0) { Pop-Location; throw "Echec des tests backend." }
Pop-Location

Write-Host "`n[3/4] Preparation du package o2switch..." -ForegroundColor Cyan
$outDir = Join-Path $root "deploy-o2switch"
$stageDir = Join-Path $outDir "stage"
$zipPath = Join-Path $outDir "portfolio-o2switch.zip"

if (Test-Path $stageDir) { Remove-Item -Recurse -Force $stageDir }
if (Test-Path $zipPath) { Remove-Item -Force $zipPath }
New-Item -ItemType Directory -Force -Path $stageDir | Out-Null

Copy-Item (Join-Path $root "server\app.cjs") $stageDir
Copy-Item (Join-Path $root "server\package.json") $stageDir
Copy-Item (Join-Path $root "server\package-lock.json") $stageDir
Copy-Item (Join-Path $root "server\.env.example") $stageDir
Copy-Item (Join-Path $root "server\src") (Join-Path $stageDir "src") -Recurse
Copy-Item (Join-Path $root "dist") (Join-Path $stageDir "public") -Recurse

# Exclure les fichiers annexes de demo
$noor = Join-Path $stageDir "public\for-noor.html"
if (Test-Path $noor) { Remove-Item -Force $noor }

Compress-Archive -Path (Join-Path $stageDir "*") -DestinationPath $zipPath -CompressionLevel Optimal
$sizeMb = [Math]::Round((Get-Item $zipPath).Length / 1MB, 2)
Write-Host "Archive creee : $zipPath ($sizeMb Mo)" -ForegroundColor Green

if ($Upload) {
  Write-Host "`n[4/4] Envoi direct vers o2switch via FTP..." -ForegroundColor Cyan
  $envFile = Join-Path $root ".env.deploy"
  if (-not (Test-Path $envFile)) {
    Remove-Item -Recurse -Force $stageDir
    Write-Host "Fichier .env.deploy introuvable." -ForegroundColor Yellow
    Write-Host "Copie .env.deploy.example en .env.deploy et renseigne ton mot de passe cPanel/FTP pour deployer en 1 commande." -ForegroundColor Yellow
    exit 1
  }

  node (Join-Path $root "scripts\upload-ftp.mjs") $stageDir
  $uploadExit = $LASTEXITCODE
  Remove-Item -Recurse -Force $stageDir
  if ($uploadExit -ne 0) { throw "Echec de l'envoi FTP." }
  Write-Host "`nDeploiement termine avec succes !" -ForegroundColor Green
} else {
  Remove-Item -Recurse -Force $stageDir
  Write-Host "`n[4/4] Package pret (utilise 'npm run deploy:o2switch' pour televerser automatiquement par FTP)." -ForegroundColor Green
}

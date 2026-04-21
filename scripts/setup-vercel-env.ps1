# Run from repo root:
#   .\scripts\setup-vercel-env.ps1
#
# Requires: linked Vercel project (folder contains .vercel) and `npx vercel login`.
# Values: Supabase → Project Settings → API (Project URL + anon public key).

$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

Write-Host "Supabase → Project Settings → API" -ForegroundColor Cyan
$url = Read-Host "Paste NEXT_PUBLIC_SUPABASE_URL (e.g. https://xxxxx.supabase.co)"
$key = Read-Host "Paste NEXT_PUBLIC_SUPABASE_ANON_KEY (anon public)"

if (-not $url.Trim() -or -not $key.Trim()) {
  Write-Error "Both values are required."
}

$envs = @("production", "preview", "development")
foreach ($e in $envs) {
  Write-Host "Setting NEXT_PUBLIC_SUPABASE_URL ($e)..." -ForegroundColor Yellow
  npx vercel env add NEXT_PUBLIC_SUPABASE_URL $e --value $url --yes --force

  Write-Host "Setting NEXT_PUBLIC_SUPABASE_ANON_KEY ($e)..." -ForegroundColor Yellow
  npx vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY $e --value $key --yes --sensitive --force
}

Write-Host "Deploying production..." -ForegroundColor Green
npx vercel deploy --prod --yes

Write-Host "Done. Open https://supabase-dashboard-ruby.vercel.app/login" -ForegroundColor Green

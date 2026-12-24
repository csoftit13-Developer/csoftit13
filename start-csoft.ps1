$ErrorActionPreference = "Stop"
$env:PATH = "C:\Project\.tools\node;C:\Project\.tools\pgsql\bin;$env:PATH"
Set-Location "C:\Project\CsoftITWebsite"

& "C:\Project\.tools\pgsql\bin\pg_ctl.exe" -D "C:\Project\.tools\pgdata" status 2>$null
if ($LASTEXITCODE -ne 0) {
  Remove-Item "C:\Project\.tools\pgdata\postmaster.pid" -Force -ErrorAction SilentlyContinue
  & "C:\Project\.tools\pgsql\bin\pg_ctl.exe" -D "C:\Project\.tools\pgdata" -l "C:\Project\.tools\pg.log" -o "-p 5432 -h 127.0.0.1" start
  Start-Sleep -Seconds 2
}

Write-Host "Starting CSoft IT Solutions production server on http://localhost:3000 ..."
& "C:\Project\.tools\node\npm.cmd" run start


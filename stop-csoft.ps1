$env:PATH = "C:\Project\.tools\pgsql\bin;$env:PATH"
if (Test-Path "C:\Project\.tools\pgdata\postmaster.pid") {
  & "C:\Project\.tools\pgsql\bin\pg_ctl.exe" -D "C:\Project\.tools\pgdata" stop -m fast
}


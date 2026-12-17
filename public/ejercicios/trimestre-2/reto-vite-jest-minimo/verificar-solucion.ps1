$ErrorActionPreference = "Stop"

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$starter = Join-Path $raiz "starter"
$tests = Join-Path $starter "tests"
$backup = Join-Path $starter "tests-backup"
$solucion = Join-Path $raiz "solucion\tests"

if (-not (Test-Path (Join-Path $starter "node_modules"))) {
    throw "Falta instalar dependencias. Entra en starter y ejecuta: npm ci"
}

if (Test-Path $backup) {
    Remove-Item $backup -Recurse -Force
}
Copy-Item $tests $backup -Recurse

$dentro = $false
try {
    Copy-Item (Join-Path $solucion "*.test.js") $tests -Force

    Push-Location $starter
    $dentro = $true

    Write-Host "`n=== Vitest ===" -ForegroundColor Cyan
    npm test
    if ($LASTEXITCODE -ne 0) { throw "npm test devolvio $LASTEXITCODE" }

    Write-Host "`n=== Jest ===" -ForegroundColor Cyan
    npm run test:jest
    if ($LASTEXITCODE -ne 0) { throw "npm run test:jest devolvio $LASTEXITCODE" }

    Write-Host "`n=== Stryker ===" -ForegroundColor Cyan
    npm run test:mutation
    if ($LASTEXITCODE -ne 0) { throw "npm run test:mutation devolvio $LASTEXITCODE" }
}
finally {
    if ($dentro) { Pop-Location }
    if (Test-Path $tests) { Remove-Item $tests -Recurse -Force }
    if (Test-Path $backup) { Rename-Item $backup "tests" }
}

Write-Host "`nVerificacion completada. Starter restaurado." -ForegroundColor Green
Write-Host "Informe: starter\reports\mutation\mutation.html"

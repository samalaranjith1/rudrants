$ErrorActionPreference = 'Stop'
$backendRoot = Split-Path -Parent $PSScriptRoot
$webRoot = Split-Path -Parent $backendRoot
$seedPath = Join-Path $backendRoot '.mock-fixtures.tmp.json'
$python = Join-Path $backendRoot '.venv\Scripts\python.exe'
$exporter = Join-Path $PSScriptRoot 'export_frontend_mocks.mjs'

if (-not (Test-Path -LiteralPath $python)) {
    throw 'Create the backend virtual environment and install requirements.txt first.'
}

try {
    Push-Location $webRoot
    try {
        node $exporter $seedPath
        if ($LASTEXITCODE -ne 0) {
            throw 'Exporting frontend mock data failed.'
        }
    }
    finally {
        Pop-Location
    }

    Push-Location $backendRoot
    try {
        & $python -m app.database.seed_demo $seedPath
        if ($LASTEXITCODE -ne 0) {
            throw 'Importing frontend mock data into MongoDB failed.'
        }
    }
    finally {
        Pop-Location
    }
}
finally {
    if (Test-Path -LiteralPath $seedPath) {
        Remove-Item -LiteralPath $seedPath
    }
}

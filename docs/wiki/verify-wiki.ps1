[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$wiki = Join-Path $repo 'docs\wiki'
$source = Join-Path $wiki 'sources\FINDER-Docs'
$errors = [System.Collections.Generic.List[string]]::new()

$inventory = Get-Content -LiteralPath (Join-Path $wiki 'source-inventory.md') -Encoding UTF8
$inventoryRows = @{}
foreach ($line in $inventory) {
    if ($line -match '^\| `(.+?)` \| `sources/FINDER-Docs/(.+?)` \| (\w+) \| `([0-9a-f]{64})` \|$') { $inventoryRows[$Matches[2]] = $Matches[4] }
}
$sourceFiles = @(Get-ChildItem -LiteralPath $source -Recurse -File)
if ($sourceFiles.Count -ne $inventoryRows.Count) { $errors.Add("원본 파일 수 불일치: 실제 $($sourceFiles.Count), 목록 $($inventoryRows.Count)") }
foreach ($relative in $inventoryRows.Keys) {
    $path = Join-Path $source ($relative.Replace('/', '\'))
    if (-not (Test-Path -LiteralPath $path)) { $errors.Add("원본 누락: $relative"); continue }
    $actual = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($actual -ne $inventoryRows[$relative]) { $errors.Add("체크섬 불일치: $relative") }
}
$mapCount = @(Get-Content -LiteralPath (Join-Path $wiki 'source-map.md') -Encoding UTF8 | Where-Object { $_ -match '^\| \[`' }).Count
if ($mapCount -ne $sourceFiles.Count) { $errors.Add("출처 지도 행 수 불일치: 실제 $mapCount, 원본 $($sourceFiles.Count)") }
foreach ($platform in @('APP','WEB')) {
    $ids = @{}
    foreach ($file in (Get-ChildItem -LiteralPath (Join-Path $source $platform) -File -Filter '*.md')) {
        $text = Get-Content -LiteralPath $file.FullName -Raw -Encoding UTF8
        if ($text -match "(?m)^#\s+($platform-[A-Z]+-\d+)") { $ids[$Matches[1]] = $true }
    }
    $featureDir = Join-Path $wiki ("clients\" + $platform.ToLowerInvariant() + '\features')
    foreach ($id in $ids.Keys) { if (-not (Test-Path -LiteralPath (Join-Path $featureDir "$id.md"))) { $errors.Add("기능 페이지 누락: $id") } }
    $actualPages = @(Get-ChildItem -LiteralPath $featureDir -File -Filter '*.md').Count
    if ($actualPages -ne $ids.Count) { $errors.Add("$platform 기능 페이지 수 불일치: 페이지 $actualPages, 원본 ID $($ids.Count)") }
}
$openapi = Get-Content -LiteralPath (Join-Path $source 'openapi-unified.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$appOpenapi = Get-Content -LiteralPath (Join-Path $source 'openapi-app.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$operationCount = 0
$commonPaths = @($openapi.paths.PSObject.Properties.Name)
foreach ($spec in @(@{ Document = $openapi; ExcludeCommon = $false }, @{ Document = $appOpenapi; ExcludeCommon = $true })) {
    foreach ($path in $spec.Document.paths.PSObject.Properties) {
        if ($spec.ExcludeCommon -and $path.Name -in $commonPaths) { continue }
        foreach ($method in $path.Value.PSObject.Properties) {
            if ($method.Name -in @('get','post','put','patch','delete','options','head')) { $operationCount++ }
        }
    }
}$endpointPages = @(Get-ChildItem -LiteralPath (Join-Path $wiki 'api\endpoints') -File -Filter '*.md').Count
if ($endpointPages -ne $operationCount) { $errors.Add("API operation 페이지 수 불일치: 페이지 $endpointPages, OpenAPI operation $operationCount") }
$markdownFiles = @(Get-ChildItem -LiteralPath $wiki -Recurse -File -Filter '*.md' | Where-Object { $_.FullName -notlike "$source\*" })
foreach ($file in $markdownFiles) {
    $content = Get-Content -LiteralPath $file.FullName -Raw -Encoding UTF8
    foreach ($match in [regex]::Matches($content, '!?(?:\[[^\]]*\])\((?:<([^>]+)>|([^\s)]+))(?:\s+[^)]*)?\)')) {
        $target = if ($match.Groups[1].Success) { $match.Groups[1].Value } else { $match.Groups[2].Value }
        if ($target -match '^(?:https?:|mailto:|data:|#)') { continue }
        $target = [Uri]::UnescapeDataString(($target -split '[?#]', 2)[0])
        if (-not $target) { continue }
        $resolved = [IO.Path]::GetFullPath((Join-Path $file.DirectoryName $target))
        if (-not (Test-Path -LiteralPath $resolved)) { $errors.Add("링크 대상 없음: $($file.FullName.Substring($repo.Length + 1)) -> $target") }
    }
}
if ($errors.Count) { foreach ($errorText in $errors) { Write-Error $errorText }; exit 1 }
[pscustomobject]@{
    SourceFiles = $sourceFiles.Count
    InventoryHashesVerified = $inventoryRows.Count
    SourceMapRows = $mapCount
    AppFeatures = (Get-ChildItem -LiteralPath (Join-Path $wiki 'clients\app\features') -File -Filter '*.md').Count
    WebFeatures = (Get-ChildItem -LiteralPath (Join-Path $wiki 'clients\web\features') -File -Filter '*.md').Count
    OpenApiOperations = $operationCount
    ApiPages = $endpointPages
    MarkdownPagesScanned = $markdownFiles.Count
    Result = 'PASS'
} | Format-List

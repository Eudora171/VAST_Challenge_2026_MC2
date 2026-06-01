param(
    [string]$ContainerName = "vast_mc2_postgres",
    [string]$DbName = "vast_mc2",
    [string]$DbUser = "vast",
    [string]$OutputDir = ".\analysis\db\backups"
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    throw "docker 未安装或不在 PATH 中。"
}

$containerId = docker ps --filter "name=$ContainerName" --format "{{.ID}}"
if (-not $containerId) {
    throw "未找到运行中的容器: $ContainerName"
}

New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$dumpPath = Join-Path $OutputDir "$DbName`_$timestamp.dump"
$containerDumpPath = "/tmp/$DbName`_$timestamp.dump"

Write-Host "导出 PostgreSQL 数据到 $dumpPath ..."
docker exec $ContainerName sh -lc "pg_dump -U $DbUser -d $DbName -Fc -f $containerDumpPath"
docker cp "${ContainerName}:${containerDumpPath}" $dumpPath | Out-Null
docker exec $ContainerName sh -lc "rm -f $containerDumpPath"

Write-Host "完成: $dumpPath"
Write-Host "下一步: 把这个 dump 文件拷贝到服务器，然后运行 import_pg_dump.ps1 导入。"
